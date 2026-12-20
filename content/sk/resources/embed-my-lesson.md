---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "Open-source aplikácia a konektor pre ChatGPT, Claude a Grok, ktoré premenia opísanú hodinu na prehrateľnú aktivitu H5P — ktorýkoľvek z 55 typov obsahu — priamo v odpovedi v chate a vrátia súbor .h5p pre Moodle alebo WordPress."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**EmbedMy Lesson** vnáša tvorbu H5P dovnútra rozhovoru s AI. Opíšete kvíz, interaktívne video alebo vetvený scenár a odpoveď prinesie funkčnú aktivitu, ktorá sa prehráva priamo na mieste, plus súbor `.h5p`, ktorý vložíte do Moodle, WordPress alebo na akúkoľvek inú stránku s H5P. Beží ako konektor pre ChatGPT, Claude a Grok; adresa pre rozhovor, ktorý prijíma vlastné konektory, je `https://mcp.embed-my.org/mcp`.

## Čo s tým môžete robiť

**Zostavte [[formative-assessment|kontrolu]] bez inštalácie H5P.** Aktivita H5P zvyčajne potrebuje stránku H5P, na ktorej sa tvorí. Tu aktivitu napíše rozhovor a zostaví sa v prehliadači, takže kvíz s piatimi otázkami, úloha typu drag-the-words, sada dialógových kariet alebo interaktívna kniha príde v odpovedi a nie je čo hostovať. Aplikácia pozná 55 H5P content types, pýta si ich podľa názvu alebo jeden vyberie z opisu.

**Premeňte vlastný materiál na aktivitu.** Východiskom môže byť téma, vložený text, PDF alebo video z YouTube či Vimea. Pri videu sa rozhovor na klip nepozerá: uvediete jeho dĺžku a o čom je a on umiestni otázky do časov, ktoré potom overíte prehratím celej aktivity.

**Vezmite výsledok inam.** Každá karta stiahne štandardný balík `.h5p`, takže artefakt vytvorený v rozhovore sa dá doručiť cez vlastný [[learning-design|dizajn kurzu]] inštitúcie a jej LMS.

**Iterujte tým, že požiadate.** „Urob druhú otázku ľahšou“ vytvorí novú kartu so zmenenou aktivitou, nie reláciu v editore.

## Pre koho je to určené

Pre učiteľov a inštrukčných dizajnérov, ktorí chcú interaktivitu v štýle H5P, ale nie server, inštaláciu pluginu či editor H5P, ktorý by sa museli učiť. Hodí sa aj každému, kto už používa [[generative-ai|generatívnu AI]] na materiály k hodinám a chce výstup v prenosnom formáte, nie stenu textu. Jedinou podmienkou je chatová aplikácia, ktorá prijíma konektory, a skutočným nákladom je to predplatné.

## Poznámky a výhrady

Je bezplatný, má licenciu MIT a nevyžaduje účet; stránka uvádza, že súbory zostávajú v zariadení a server nič neuchováva, s podrobnosťami na stránke o súkromí. Tvrdenie o efektivite — že približne 70% aktivity napíše zostavenie v prehliadači, 1,730 tokenov oproti 5,680 pre tú istú hodinu zadanú priamo — je vlastné meranie projektu na výstupe [[llm|modelu]], užitočné ako smer, nie ako benchmark. Vygenerované otázky patria rozhovoru, takže každú aktivitu treba skontrolovať, kým sa k nej žiaci dostanú. Balíky sa zostavujú s aktuálnymi knižnicami H5P a vyžadujú Moodle 4.5.11, 5.0.7, 5.1.4 alebo novší, prípadne plugin H5P pre WordPress 1.17 alebo novší. Stránka nie je prepojená s H5P Group.

## Prepojené pojmy

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
