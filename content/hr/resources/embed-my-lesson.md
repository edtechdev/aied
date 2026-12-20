---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "Aplikacija otvorenog koda i konektor za ChatGPT, Claude i Grok koji opisanu lekciju pretvaraju u H5P aktivnost koja se može igrati — bilo koju od 55 vrsta sadržaja — unutar odgovora u razgovoru i vraćaju datoteku .h5p za Moodle ili WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**EmbedMy Lesson** stavlja H5P autorstvo unutar AI razgovora. Opišete kviz, interaktivni video ili razgranati scenarij i odgovor sadrži radnu aktivnost koja se izvodi odmah u odgovoru, plus `.h5p` datoteku koju možete ubaciti u Moodle, WordPress ili bilo koje drugo H5P mjesto. Radi kao konektor za ChatGPT, Claude i Grok; adresa za razgovor koji prima prilagođene konektore jest `https://mcp.embed-my.org/mcp`.

## Što možete raditi s tim

**Izradite [[formative-assessment|provjeru]] bez instalacije H5P-a.** H5P aktivnost obično treba H5P mjesto na kojem se izrađuje. Ovdje aktivnost piše razgovor i gradi se u pregledniku, pa kviz od pet pitanja, zadatak povlačenja riječi, skup kartica s dijalogom ili interaktivna knjiga stiže u odgovoru bez ičega što treba hostati. Aplikacija poznaje 55 H5P vrsta sadržaja, traži ih po imenu ili odabire jednu iz opisa.

**Pretvorite vlastiti materijal u aktivnost.** Polazište može biti tema, zalijepljeni tekst, PDF ili video s YouTubea ili Vimea. Za video razgovor ne gleda snimku: navedete njezinu duljinu i što govori, a on postavlja pitanja na vremenima koja zatim provjerite puštajući aktivnost do kraja.

**Odnesite rezultat negdje drugdje.** Svaka kartica preuzima standardni `.h5p` paket, pa se artefakt nastao u razgovoru može dostaviti kroz vlastiti [[learning-design|dizajn kolegija]] ustanove i njezin LMS.

**Iterirajte pitanjem.** „Olakšaj drugo pitanje” daje novu karticu s promijenjenom aktivnošću, a ne sesiju u uređivaču.

## Za koga je

Nastavnici i dizajneri nastave koji žele interaktivnost u stilu H5P-a, ali ne poslužitelj, instalaciju dodatka ni H5P uređivač koji treba naučiti. Odgovara i svakome tko već rabi [[generative-ai|generativnu umjetnu inteligenciju]] za materijale za nastavu i želi izlaz u prenosivom formatu, a ne u zidu teksta. Aplikacija za razgovor koja prima konektore jedini je preduvjet, a ta je pretplata stvarni trošak.

## Napomene i upozorenja

Besplatan je, pod licencijom MIT i ne traži račun; stranica navodi da datoteke ostaju na uređaju i da poslužitelj ništa ne čuva, s pojedinostima na stranici o privatnosti. Tvrdnja o učinkovitosti — da oko 70% aktivnosti piše preglednička izrada, 1,730 tokena naspram 5,680 za istu lekciju zatraženu izravno — vlastito je mjerenje izlaza [[llm|modela]] ovog projekta, korisno kao smjer, a ne kao mjerilo. Generirana pitanja pripadaju razgovoru, pa svaku aktivnost treba provjeriti prije nego je učenici vide. Paketi se grade s aktualnim H5P knjižnicama i traže Moodle 4.5.11, 5.0.7, 5.1.4 ili noviji, ili WordPress H5P dodatak 1.17 ili noviji. Stranica nije povezana s H5P Group.

## Povezani pojmovi

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
