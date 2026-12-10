---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/teacher-hive
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
type: resource
summary: "Tony Vincents gratis-til-bruk hostingplattform der lærere publiserer AI-genererte klasseromsapper, deler dem via lenke eller QR-kode, og blar gjennom hundrevis av apper laget av andre lærere."
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-10"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]

---


*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**Teacher Hive** er en hosting- og delingsplattform for lærerlagde klasseromsapper, bygget av Tony Vincent. Premisset er at det vanskelige med AI i klasserommet ikke lenger er å få en modell til å skrive en liten app, men å finne et sted den kan kjøre på et skolenettverk og være enkel for elevene å åpne. Lærere limer inn eller laster opp en enkelt HTML-fil produsert av ChatGPT, Claude eller Gemini, og Teacher Hive serverer den på en kort offentlig lenke med et ikon og QR-kode. Bla gjennom, bokmerke, følge og publisere er gratis; et betalt Pro-nivå hever lagrings- og appgrensene.

## Hva du kan gjøre med den

**Bla gjennom** publiserte apper etter samling — hjernepauser, ELA, matematikk, naturfag, samfunnsfag, lærerverktøy — og deretter **Publiser** en app ved å lime inn HTML og legge til navn, beskrivelse, ikon og AI-attribusjon. Hver app får en infoside med en Start-knapp og QR-visning, og åpnes uten merkevarebygging eller elevinnlogging. Et valgfritt **Superpowers**-lag legger til lagrede svar, AI-kall, e-post og fillagring, målt etter plan. For en enkelt app som ikke trenger et galleri, fungerer to gratis alternativer med dra-og-slipp: [Cloudflare Drop](https://www.cloudflare.com/drop/) publiserer en mappe, zip eller enkelt HTML-fil til en workers.dev-URL uten konto, forutsatt at du gjør krav på utrullingen innen 60 minutter, og [Netlify Drop](https://app.netlify.com/drop) publiserer de samme inndataene til en offentlig lenke på sin gratisplan.

## Hvem den er for

K–12-lærere som har brukt [[generative-ai|generativ AI]] til å bygge et lite verktøy og trenger et pålitelig sted å hoste det, er hovedpublikummet; plattformen er laget for [[vibe-coding]] snarere enn for utviklere. Undervisningsdesignere og lærerutdannere kan bruke samlingene som eksempler og som en lavterskel måte å bygge [[teacher-ai-competency|AI-kompetanse hos lærere]].

## Merknader og forbehold

Member og Builder er gratis (Builder: 50 apper, 50 MB); Pro koster \$10 per måned eller \$60 per år for 500 apper. Tilgangen er freemium.

Personvern er den sterkere påstanden, men den flytter ansvaret over på lærerne. Teacher Hive oppretter ingen elevkontoer, ber elevene om ingen personopplysninger og kjører ingen [[learning-analytics|analyse]]- eller annonseskript i publiserte apper. Fordi appene er offentlige via lenke, gjør vilkårene lærerne ansvarlige for å sikre at appene deres ikke samler inn navn, e-poster, elev-ID-er eller posisjon. Dekningen for tilgjengelighet (WCAG 2.2 AA) gjelder Teacher Hives egne sider, ikke lærerlagde apper, som er utestet. Det oppgis ingen [[open-source|åpen kildekode]]-lisens, og oppetid og datalagring er ikke garantert.
