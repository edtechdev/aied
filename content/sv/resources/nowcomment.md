---
title: "NowComment"
created: "2026-11-12T11:36:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "En gratis kontobaserad annoteringsplattform där trådad diskussion fästs vid specifika meningar, bildregioner och videotidsstämplar, och där OpenAI-baserade ”AI-tankepartner” kan skriva ett utkast till svar på en vald passage som studenten redigerar före publicering."
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
translation_of: resources/nowcomment
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

NowComment gör en text, en bild eller en video till en diskussionsyta: kommentarer trådas mot exakt den mening, det stycke, den bildregion eller den tidsstämpel de svarar på, så att ett klasssamtal förblir förankrat i evidens i stället för att glida iväg till ett kommentarsflöde. Det som skiljer den från ett vanligt annoteringsverktyg är AI-lagret som underhållaren byggt in i samma yta – en [OpenAI-baserad](https://nowcomment.com/) ”AI-tankepartner” kan tillfrågas om en passage läsaren har markerat, och resultatet kommer som ett redigerbart utkast i stället för som svaret.

## Vad du kan göra med den

Ladda upp ett dokument, bjud in läsare, och varje markerad passage kan bära flera konversationer, visade i en sidokolumn eller inline. **Fråga AI** på en dubbelklickad mening eller ett stycke öppnar en partnerväljare: läsaren väljer en *GPT-tankepartner*, skriver en fråga, lägger till en valfri notering om läsaren och kan **Skicka igen** upprepade gånger tills utdata är användbart. Svaret redigeras sedan på plats innan det publiceras, vilket gör studenten till medförfattare till AI-texten i stället för dess vidarebefordrare. En katalog med granskade partner ligger bredvid användarskapade, och sajtens hjälpmaterial innehåller [[prompt-engineering|prompt]]guider som får en assistent att be läsaren planera en revidering i stället för att producera en. Ett medföljande mönster, *GPT Dialogue Notebook*, samlar veckovisa skriftliga loggar plus de texter, bilder och videor de kopplar till, med [[privacy|integritet]] inställd per dokument, så att AI-dialogen ackumuleras över en termin i stället för att nollställas varje session. Inbyggd [[learning-analytics|analys]] räknar kommentarer och besök per dokument och exporterar till CSV.

Själva annoteringsloopen är en design för [[collaborative-learning|kollaborativt lärande]] i äldre bemärkelse: läsare svarar på samma evidens, och tråden registrerar vem som sade vad om vilken mening. Eftersom svaren kan vara från kamrater eller AI fungerar den också som en yta för [[peer-assessment|kamratbedömning]] med låg risk, och partnerpromptarna kan riktas mot kvaliteterna hos [[ai-feedback-quality|användbar AI-återkoppling]] i stället för mot svar.

## Vem den är för

Lärare som driver närläsning, dokumentstudier eller medieanalys i [[k-12|K-12]] eller [[higher-ed|högre utbildning]], och fakultetsutvecklare som vill att studenter förhandlar om en text med en assistent öppet i stället för i ett privat chattfönster. Underhållaren Paul Allison spelar in regelbundna genomgångar och klassrumsexempel på [sin YouTube-kanal](https://youtube.com/@paulallison), inklusive en serie om AI-tankepartner i skrivklassrum, vilket är det praktiska sättet att se partnerarbetsflödet innan man binder en klass till det.

## Noteringar och förbehåll

Konton är gratis, och dokument kan vara offentliga eller delas med en inbjuden grupp. AI-partnerna körs på OpenAI:s [[llm|stora språkmodeller]], så valda passager och frågor lämnar plattformens egen drift och omfattas av leverantörens villkor – ett distrikt bör läsa datahanteringsarrangemanget innan det används med minderåriga. Utdata begränsas av en tokengräns som sajten säger att man fortfarande utökar, partnerkatalogen ligger bakom inloggning, och AI-ytorna är en snabbrörlig del av produkten: betrakta varje förmåga som beskrivs här som sajtens läge i november 2026, inte som en fast funktionsuppsättning.
