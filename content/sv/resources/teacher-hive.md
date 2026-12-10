---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Tony Vincents gratis hostingplattform där lärare publicerar AI-genererade klassrumsappar, delar dem via länk eller QR-kod och bläddrar bland hundratals appar gjorda av andra lärare."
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
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/teacher-hive
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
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


*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**Teacher Hive** är en plattform för hosting och delning av lärargjorda klassrumsappar, byggd av Tony Vincent. Premissen är att det svåra med AI i klassrummet inte längre är att få en modell att skriva en liten app, utan att hitta någonstans där den körs på ett skolnätverk och är lätt för eleverna att öppna. Lärare klistrar in eller laddar upp en enda HTML-fil producerad av ChatGPT, Claude eller Gemini, och Teacher Hive serverar den på en kort publik länk med en ikon och QR-kod. Bläddring, bokmärken, följning och publicering är gratis; en betald Pro-nivå höjer lagrings- och appgränserna.

## Vad du kan göra med den

**Bläddra** bland publicerade appar efter samling – hjärnpauser, engelska (ELA), matematik, naturvetenskap, samhällskunskap, lärarverktyg – och **Publicera** sedan en app genom att klistra in HTML och lägga till namn, beskrivning, ikon och AI-tillskrivning. Varje app får en infosida med en Starta-knapp och QR-visning, och öppnas utan varumärke eller elevinloggning. Ett valfritt **Superpowers**-lager lägger till sparade svar, AI-anrop, e-post och fillagring, mätt per plan. För en enda app som inte behöver ett galleri fungerar två gratis alternativ med drag-och-släpp: [Cloudflare Drop](https://www.cloudflare.com/drop/) publicerar en mapp, zip eller en enda HTML-fil till en workers.dev-URL utan konto, förutsatt att du gör anspråk på driftsättningen inom 60 minuter, och [Netlify Drop](https://app.netlify.com/drop) publicerar samma indata till en publik länk på sin gratisplan.

## Vem den är för

Lärare i grund- och gymnasieskola (K–12) som har använt [[generative-ai|generativ AI]] för att bygga ett litet verktyg och behöver någonstans tillförlitligt att hosta det är den primära målgruppen; plattformen är designad för [[vibe-coding]] snarare än för utvecklare. Instruktionsdesigners och lärarutbildare kan använda samlingarna som exempel och som ett sätt med låg insats att bygga [[teacher-ai-competency|lärar-AI-kompetens]].

## Anteckningar och förbehåll

Member och Builder är gratis (Builder: 50 appar, 50 MB); Pro kostar \$10 per månad eller \$60 per år för 500 appar. Åtkomsten är freemium.

Integritet är det starkare påståendet, men det flyttar ansvaret till lärarna. Teacher Hive skapar inga elevkonton, ber inte eleverna om någon personlig information och kör inga [[learning-analytics|analys]]- eller annonsskript inuti publicerade appar. Eftersom apparna är publika via länk gör villkoren lärarna ansvariga för att säkerställa att deras appar inte samlar in namn, e-postadresser, elev-ID:n eller plats. Tillgänglighetstäckningen (WCAG 2.2 AA) gäller Teacher Hives egna sidor, inte lärargjorda appar, som är otestade. Ingen [[open-source|öppen källkodslicens]] anges, och driftstid och datalagring garanteras inte.
