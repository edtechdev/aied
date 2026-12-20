---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "Open-source aplikace a konektor pro ChatGPT, Claude a Grok, který z popsané lekce udělá hratelnou aktivitu H5P — kterýkoli z 55 typů obsahu — přímo v odpovědi chatu a vrátí soubor .h5p pro Moodle nebo WordPress."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**EmbedMy Lesson** přináší tvorbu H5P do chatu s AI. Popište kvíz, interaktivní video nebo rozvětvený scénář a odpověď přinese funkční aktivitu, která se hned přehraje, plus soubor `.h5p` k vložení do Moodle, WordPressu nebo jiného webu s H5P. Funguje jako konektor pro ChatGPT, Claude a Grok; adresa pro chat, který přijímá vlastní konektory, je `https://mcp.embed-my.org/mcp`.

## Co s ním můžete dělat

**Vytvořte [[formative-assessment|kontrolu]] bez instalace H5P.** Aktivita H5P obvykle potřebuje web s H5P, na kterém se vytváří. Tady aktivitu napíše chat a sestaví ji prohlížeč, takže kvíz o pěti otázkách, úloha s přetahováním slov, sada dialogových karet nebo interaktivní kniha přijdou v odpovědi a není co hostovat. Aplikace zná 55 typů obsahu H5P, můžete je vyžádat jménem nebo nechat vybrat podle popisu.

**Přeměňte vlastní materiál v aktivitu.** Výchozím bodem může být téma, vložený text, PDF nebo video z YouTube či Vimeo. U videa chat klip nesleduje: uvedete jeho délku a co říká a on umístí otázky do časů, které pak zkontrolujete přehráním aktivity.

**Vezměte výsledek jinam.** Každá karta stáhne standardní balíček `.h5p`, takže artefakt vytvořený v chatu lze doručit přes vlastní [[learning-design|návrh kurzu]] instituce a její LMS.

**Iterujte dotazem.** „Udělej druhou otázku jednodušší“ vytvoří novou kartu se změněnou aktivitou, ne editační relaci.

## Pro koho je určen

Pro instruktory a návrháře výuky, kteří chtějí interaktivitu ve stylu H5P, ale ne server, instalaci pluginu ani učení se editoru H5P. Hodí se i pro každého, kdo už [[generative-ai|generativní AI]] používá na výukové materiály a chce výstup v přenosném formátu, ne zeď textu. Jediným předpokladem je chatovací aplikace, která přijímá konektory, a skutečným nákladem je to předplatné.

## Poznámky a upozornění

Je zdarma, pod licencí MIT a nepotřebuje účet; web uvádí, že soubory zůstávají v zařízení a server nic neuchovává, podrobnosti najdete na stránce o soukromí. Tvrzení o efektivitě — že přibližně 70% aktivity napíše sestavení v prohlížeči, 1,730 tokenů proti 5,680 u stejné lekce zadané přímo — je vlastní měření projektu na výstupu [[llm|modelu]], užitečné jako směr, ne jako měřítko. Vygenerované otázky jsou z chatu, takže každou aktivitu je třeba zkontrolovat, než se k ní žáci dostanou. Balíčky se sestavují se současnými knihovnami H5P a potřebují Moodle 4.5.11, 5.0.7, 5.1.4 nebo novější, případně plugin H5P pro WordPress 1.17 nebo novější. Web není spojen se společností H5P Group.

## Související pojmy

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
