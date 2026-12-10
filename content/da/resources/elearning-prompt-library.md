---
title: "eLearning-promptbibliotek og ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyers to undervisningsdesign-repositories: et promptbibliotek med 22 kopible AI-prompts, hver mærket med den læringsteori, den anvender, og ActionMap Prompt Studio, et browserbaseret værktøj, der gør et præstationsmål og en SOP til en JSON-prompt og renderer modellens svar i en fast tilgængelig skal."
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
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**eLearning-promptbibliotek** er et GitHub-repository af Sunil Iyer, der samler [[prompt-engineering|AI-prompts]] skrevet til undervisningsdesignere, eLearning-udviklere og projektledere inden for læring og udvikling. Toogtyve promptfiler ligger i syv kategorimapper — [[learning-design|undervisningsdesign]], indholdsudvikling, Articulate Storyline og Rise, evaluering, projektledelse, kvalitetskontrol og revision samt AI-medier. Hver fil er en kopiér-og-indsæt-blok med pladsholdere i kantede parenteser, og hver angiver den [[learning-theories|læringsteori]], den anvender; et ledsagende referencedokument oplister tres teorier i seks familier. Forfatterens ramme er, at generiske prompts producerer indhold, der ser undervisningsmæssigt ud, uden at være forankret i, hvordan mennesker lærer, og at det er mærkningen af hver prompt med en navngivet teori, der gør sættet brugbart.

**ActionMap Prompt Studio** er samme forfatters browserbaserede ledsager på [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Det tager et præstationsmål og en kildeprocedure, vælger en primær og en sekundær teori fra det samme sæt på tres teorier og sammensætter en masterprompt, hvis output er begrænset til JSON. Prompten kopieres manuelt ind i Gemini, Claude eller [[generative-ai|ChatGPT]]; svaret indsættes tilbage; og en fast kursskal renderer det til en enkelt selvstændig `.html`-fil. Intet kører på en server, og ingen API-nøgle er involveret.

## Hvad du kan gøre med det

Biblioteket er ordnet efter produktionsopgave frem for efter værktøj. Dets undervisningsdesignprompts dækker hulledsanalyse over for [[bloom-taxonomy|Blooms taksonomi]], en revision af kognitiv belastning, omsætning af ekspertnoter til en lektionsplan, valg af en teori, planlægning af et Gagné-modul med ni begivenheder, handlingskortlægning og en tilgængelighedsrevision efter UDL. Indholdsprompts bygger storyboard-skeletter, oplæsningstekster og en gennemgang af ARCS-motivation. Prompts til Storyline og Rise handler om triggerlogik, rækkefølgen af Rise-blokke og HTML5-interaktionsspecifikationer; evalueringsprompts dækker forgreningsscenarier, spørgsmålsbanker og planlægning af Kirkpatrick-evaluering; og to projektledelses- og to kvalitetskontrolprompts runder sættet af.

Prompterne er værktøjsuafhængige — README'en siger, at de kører i Claude, ChatGPT eller Gemini — og bidragsguiden beder hver forfatter om tre til fem korte »noter« med iterationstips.

Studiet gør det samme teorisæt til en produktionsvej med tre trin. Du indtaster målet og SOP'en; beslutningsmotoren vælger teorierne og indbygger regler for verber fra den reviderede Bloom-taksonomi og et læsbarhedsloft på ottende klasses niveau i prompten; du kopierer prompten ind i en model og indsætter JSON'en tilbage. Skallen leverer derefter layoutet, så en model, der skriver dårlig markup, ikke kan ødelægge siden.

Dets repository indeholder to eksporter lavet fra ét kildedokument, en SOP for phishingrespons: en passiv studieside med vendekort og vurdering Rigtig/Forkert samt en handlingskortlagt simulation, der åbner på en spoofet e-mail fra en leder og rapporterer konsekvenser på en tidslinje. Det par er den tydeligste demonstration af forfatterens påstand, og det er forfatterens egen sammenligning, ikke en uafhængig test.

Outputtet er en enkelt HTML-fil, som README'en siger passer til webhotel, indlejring i Rise 360 eller SCORM-indpakning.

## Hvem det er til

Til undervisningsdesignere og udviklere af undervisningsteknologi, der vil have et udgangspunkt mærket med en teori i stedet for en tom promptboks, og til lærings- og udviklingsteams, der bygger kurser i Articulate Rise eller Storyline. Det passer til én, der allerede ved, hvilken teori der passer til et projekt, og vil have promptens stillads. Det er et sæt til professionel produktion rettet mod voksenlæring og [[professional-training|læring på arbejdspladsen]], ikke et klasseværelsesværktøj til studerende.

Studiet passer til den samme person på et senere stadie, hvor leverancen er et scenarie frem for et dokument. Det kræver en kildeprocedure, så det er et arbejdsplads- eller complianceværktøj, før det er et undervisningsværktøj.

## Noter og forbehold

- **Tællingerne er uenige.** README-badgeet i biblioteket og dets kategoritabel siger begge 23 prompts; repositoryet indeholder 22 Markdown-promptfiler, og dets egen indekstabel stopper ved 22.
- **Teorimærkningen er forfatterens egen kortlægning.** Intet validerer, at en prompt anvender den teori, den angiver. »Evidensbaseret« og »produktionsklar« er forfatterens påstande, og hvert output skal stadig fagligt kontrolleres, før det kommer i et kursus. Studiets bibliotek på tres teorier er den samme uvaliderede kortlægning.
- **Tilgængelighed er en påstand, ikke en revision.** Studiets skal beskrives som låst og i overensstemmelse med WCAG 2.1 AA, og der rapporteres ingen tredjepartskontrol. Behandl det som et bedre udgangspunkt end en modelskrevet side, ikke som en compliance-dokumentation.
- **Demo-sammenligningen er forfatterens.** To eksporter fra én SOP viser en passiv side ved siden af en handlingskortlagt simulation; om den anden lærer mere, er ikke målt.
- **Licenserne er forskellige.** Promptbiblioteket er MIT-licenseret, frit at kopiere og tilpasse med kildeangivelse. Studiets repository angiver ingen licens, så dets kode kan læses, men er ikke licenseret til genbrug.
- **Meget ungt og uvurderet.** Biblioteket har én bidragyder og to stjerner og blev oprettet den 15. november 2026; studiet blev oprettet den 26. november 2026 med otte commits og to stjerner. Der er ikke udgivet udgivelser for nogen af dem. Adoptionsantal er som læst den 28. november 2026.
- **Modelafhængigt.** Studiets outputkvalitet hviler på den JSON, en model returnerer; et misdannet svar og et uegnet teorivalg ender begge uændret i skallen.
