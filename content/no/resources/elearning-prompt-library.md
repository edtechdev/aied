---
title: "eLearning-ledetekstbibliotek og ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyers to depot for instruksjonsdesign: et ledetekstbibliotek med 22 kopier-og-lim AI-ledetekster som hver er merket med læringsteorien den bruker, og ActionMap Prompt Studio, en bygger som bare kjører i nettleseren og gjør et prestasjonsmål og en SOP om til en JSON-ledetekst og gjengir modellens svar i et fast, tilgjengelig skall."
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**eLearning-ledetekstbibliotek** er et GitHub-depot av Sunil Iyer som samler [[prompt-engineering|AI-ledetekster]] skrevet for instruksjonsdesignere, eLearning-utviklere og L&D-prosjektledere. Tjueto ledetekstfiler ligger i sju kategorimapper — [[learning-design|instruksjonsdesign]], innholdsutvikling, Articulate Storyline og Rise, vurdering, prosjektledelse, kvalitetssikring og gjennomgang, og AI-medier. Hver fil er en blokk for kopier og lim inn med plassholdere i hakeparenteser, og hver navngir [[learning-theories|læringsteorien]] den bruker; et tilhørende referansedokument lister seksti teorier i seks familier. Forfatterens framstilling er at generiske ledetekster gir innhold som ser ut som undervisning uten å være forankret i hvordan folk lærer, og at det å merke hver ledetekst med en navngitt teori er det som gjør settet brukbart.

**ActionMap Prompt Studio** er samme forfatters følgesvenn som bare kjører i nettleseren, på [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Den tar et prestasjonsmål og en kildeprosedyre, velger en primær og en sekundær teori fra det samme settet på seksti teorier, og setter sammen en hovedledetekst der utdataene er begrenset til JSON. Ledeteksten kopieres inn i Gemini, Claude eller [[generative-ai|ChatGPT]] for hånd; svaret limes tilbake; og et fast kursskall gjengir det til én selvstendig `.html`-fil. Ingenting kjører på en server, og ingen API-nøkkel er involvert.

## Hva du kan gjøre med det

Biblioteket er organisert etter produksjonsoppgave, ikke etter verktøy. Ledetekstene for instruksjonsdesign dekker gapanalyse mot [[bloom-taxonomy|Blooms taksonomi]], en revisjon av kognitiv belastning, å gjøre SME-notater om til en undervisningsplan, valg av teori, planlegging av en Gagné-modul med ni hendelser, action mapping og en UDL-tilgjengelighetsrevisjon. Innholdsledetekstene bygger storyboardskall, fortellerskript og en ARCS-motivasjonsgjennomgang. Storyline- og Rise-ledetekstene tar for seg triggerlogikk, rekkefølgen på Rise-blokker og spesifikasjoner for HTML5-interaksjon; vurderingsledetekstene dekker forgrenede scenarier, spørsmålsbanker og Kirkpatrick-evalueringsplanlegging; og to prosjektledelsesledetekster og to kvalitetssikringsledetekster fullfører settet.

Ledetekstene er verktøyagnostiske — README-filen sier at de kjører i Claude, ChatGPT eller Gemini — og bidragsveiledningen ber hver forfatter om tre til fem korte «Notes» med iterasjonstips.

Studioet gjør det samme teorisettet om til en produksjonsløype i tre trinn. Du legger inn målet og SOP-en; beslutningsmotoren velger teoriene og bygger inn regler for verb i revidert Bloom og et lesbarhetstak på åttende trinn i ledeteksten; du kopierer ledeteksten inn i en modell og limer JSON-en tilbake. Skallet leverer deretter oppsettet, slik at en modell som skriver dårlig markup, ikke kan ødelegge siden.

Depotet inneholder to eksporter laget fra ett kildedokument, en SOP for phishingrespons: en passiv studieside med vendekort og Correct/Incorrect-vurdering, og en action-mappet simulering som åpner med en forfalsket e-post fra en toppleder og rapporterer konsekvensene på en tidslinje. Det paret er den tydeligste demonstrasjonen av forfatterens påstand, og det er forfatterens egen sammenligning, ikke en uavhengig test.

Utdataene er én HTML-fil, som README-filen sier passer for webhotell, innbygging i Rise 360 eller SCORM-pakking.

## Hvem det er for

Instruksjonsdesignere og utviklere av utdanningsteknologi som vil ha et teorimerket utgangspunkt i stedet for en tom ledetekstboks, og L&D-team som bygger Articulate Rise- eller Storyline-kurs. Det passer for noen som allerede vet hvilken teori som passer til et prosjekt, og som vil ha ledetekststillaset. Det er et sett for profesjonell produksjon rettet mot voksen- og [[professional-training|arbeidsplasslæring]], ikke et klasseromsverktøy for elever.

Studioet passer for den samme personen på et senere stadium, når leveransen er et scenario i stedet for et dokument. Det krever en kildeprosedyre, og er dermed et arbeidsplass- eller etterlevelsesverktøy før det er et undervisningsverktøy.

## Merknader og forbehold

- **Tallene stemmer ikke.** README-merket og kategoritabellen til biblioteket sier begge 23 ledetekster; depotet inneholder 22 Markdown-ledetekstfiler, og dets egen indekstabell stopper på 22.
- **Teorimerkingen er forfatterens egen kartlegging.** Ingenting validerer at en ledetekst bruker teorien den navngir. «Evidence-based» og «production-ready» er forfatterens påstander, og hvert resultat må fortsatt faglig sjekkes før det går inn i et kurs. Teoribiblioteket på seksti teorier i studioet er den samme uvaliderte kartleggingen.
- **Tilgjengelighet er en påstand, ikke en revisjon.** Skallet i studioet beskrives som låst og WCAG 2.1 AA-kompatibelt, og ingen tredjepartskontroll rapporteres. Behandle det som et bedre utgangspunkt enn en modellskrevet side, ikke som en dokumentasjon på etterlevelse.
- **Sammenligningen i demoen er forfatterens.** To eksporter fra én SOP viser en passiv side ved siden av en action-mappet simulering; om den andre lærer bort mer, er ikke målt.
- **Lisensene er ulike.** Ledetekstbiblioteket har MIT-lisens, fritt å kopiere og tilpasse med kreditering. Studio-depotet oppgir ingen lisens, så koden er lesbar, men ikke lisensiert for gjenbruk.
- **Svært ungt og uprøvd.** Biblioteket har én bidragsyter og to stjerner og ble opprettet 15. november 2026; studioet ble opprettet 26. november 2026 med åtte commits og to stjerner. Ingen utgivelser er publisert for noen av dem. Adopsjonstallene er lest 28. november 2026.
- **Modellavhengig.** Kvaliteten på utdataene fra studioet hviler på JSON-en en modell returnerer; et misdannet svar og et uegnet teorivalg havner begge uendret i skallet.
