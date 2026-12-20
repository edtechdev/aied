---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "Isang open-source na app at connector para sa ChatGPT, Claude at Grok na ginagawang nalalarong aktibidad na H5P ang isang inilarawang aralin — sa alinman sa 55 H5P content types — sa loob mismo ng sagot sa chat, at nagbabalik ng .h5p file para sa Moodle o WordPress."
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
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**EmbedMy Lesson** ay naglalagay ng H5P authoring sa loob ng isang AI chat. Ilarawan ang isang quiz, isang interactive na video o isang branching scenario at ang sagot ay may dalang gumaganang aktibidad na nalalaro sa mismong lugar, kasama ang isang `.h5p` file na maaaring ilagay sa Moodle, WordPress o anumang iba pang H5P site. Tumatakbo ito bilang connector para sa ChatGPT, Claude at Grok; ang address para sa chat na tumatanggap ng custom connector ay `https://mcp.embed-my.org/mcp`.

## Ano ang magagawa mo rito

**Bumuo ng [[formative-assessment|pagsusuri]] nang walang H5P install.** Karaniwang kailangan ng isang H5P activity ng H5P site para gawin ito. Dito, ang chat ang nagsusulat ng aktibidad at ang browser ang bumubuo nito, kaya ang limang-tanong na quiz, gawaing drag-the-words, set ng dialog card o interactive na libro ay dumarating sa sagot na wala nang ipo-host. Kilala ng app ang 55 H5P content types, hinihingi ang mga ito sa pangalan o pumipili ng isa mula sa isang paglalarawan.

**Gawing aktibidad ang sarili mong materyal.** Maaaring maging simulang punto ang isang paksa, na-paste na teksto, isang PDF o isang video mula sa YouTube o Vimeo. Para sa video, hindi pinapanood ng chat ang clip: sinasabi mo ang haba nito at ang sinasabi nito, at naglalagay ito ng mga tanong sa mga oras na pagkatapos ay susuriin mo sa paglalaro ng buong aktibidad.

**Dalhin ang resulta sa ibang lugar.** Bawat card ay nagda-download ng karaniwang `.h5p` package, kaya ang artifact na ginawa sa chat ay maaaring ihatid sa pamamagitan ng sariling [[learning-design|course design]] at LMS ng institusyon.

**Ulitin sa pamamagitan ng pagtatanong.** Ang "Gawing mas madali ang ikalawang tanong" ay gumagawa ng bagong card na may binagong aktibidad sa halip na isang editor session.

## Para kanino ito

Mga instructor at instructional designer na gustong magkaroon ng H5P-style na interaktibidad ngunit ayaw ng server, plugin install o H5P editor na aaralin. Angkop din ito sa sinumang gumagamit na ng [[generative-ai|generative AI]] para sa materyal ng aralin at gustong nasa portable na format ang output kaysa sa isang pader ng teksto. Isang chat app na tumatanggap ng connector ang tanging prerequisite, at ang subscription na iyon ang tunay na gastos.

## Mga tala at pag-iingat

Libre ito, may lisensyang MIT at hindi nangangailangan ng account; sinasabi ng site na nananatili sa device ang mga file at wala itong itinatago sa server, na may detalye sa privacy page nito. Ang pag-aangkin sa kahusayan — na humigit-kumulang 70% ng isang aktibidad ay isinusulat ng browser build, 1,730 token kumpara sa 5,680 para sa parehong aralin kapag direktang tinanong — ay sariling pagsukat ng proyekto sa output ng [[llm|model]], kapaki-pakinabang bilang direksyon kaysa bilang benchmark. Ang mga tanong na nabuo ay galing sa chat, kaya bawat aktibidad ay kailangang suriin bago ito makarating sa mga mag-aaral. Ang mga package ay ginawa gamit ang kasalukuyang H5P library at nangangailangan ng Moodle 4.5.11, 5.0.7, 5.1.4 o mas bago, o ang WordPress H5P plugin 1.17 o mas bago. Hindi kaakibat ang site sa H5P Group.

## Mga kaugnay na konsepto

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
