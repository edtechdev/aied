---
title: "LiaScript"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang bukas na diyalektong Markdown na gumagawa sa isang plain text file tungong interaktibong kurso sa browser, may pagsusulit at tumatakbong code, kasama ang isang multi-agent na katulong sa pagbuo ng mga kurso gamit ito."
url: https://liascript.github.io/
source_code: https://github.com/LiaScript/LiaScript
author: "André Dietrich and contributors"
resource_type: [open format or specification, developer tool, collection of tools]
access: [free]
license: "BSD-3-Clause"
last_verified: "2026-09-24"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source]
audience: [instructors, learners, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [lesson-md]
connected_videos: [liascript-hello]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, open-source, online-teaching-and-learning, active-learning, cs-education, edtech-platform]
translation_of: "resources/liascript"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **LiaScript** ay isang pinalawak na diyalektong Markdown kasama ang isang interpreter para dito. Nagiging interaktibong kurso ang isang plain text file: mababasa ang parehong dokumento bilang salaysay, maipapalabas bilang slides, o masusuyod bilang kurso, lahat sa browser. Walang kailangang i-install upang sumulat o bumasa ng isa.

## Ano ang magagawa mo rito

Dumarating ang mga pagsusulit sa mga anyong inaasahan ng isang guro, kabilang ang multiple choice, matrix na tanong, text input, dropdown at gap text, na direktang nakasulat sa Markdown. Maaaring gawing na-e-edit at tumatakbo ang mga code block para sa mga tutorial sa [[cs-education|programming]], at pinapaloob ng isang macro system ang mga JavaScript library sa magagamit muli na bloke upang hindi na kailanganin ng mga interaktibong diagram ang code mula sa bawat may-akda. Naka-host ang isang kurso saanman nagtatago ng teksto ang may-akda, walang serbisyong magkukulong sa iyo, at tumatakbo ang lahat sa client-side, kaya gumagana nang offline ang isang na-load na kurso. Pinapakete ng LiaScript Exporter ang isa bilang SCORM para sa Moodle, ILIAS at iba pang [[edtech-platform|learning management system]].

## Ang teaching agent para sa pagbuo ng mga kurso

Naglalathala rin ang proyekto ng isang **[teaching agent](https://github.com/LiaScript/teaching-agent)** para sa pagsulat ng mga kursong LiaScript, na lisensiyado sa ilalim ng Boost Software License 1.0. Apat na agent para sa pagtuturo, biswal na disenyo, pagsusuri ng mag-aaral at paglalathala ang gumagana sa paligid ng isang file ng proyekto na may hawak ng estado ng kurso, na may define-first na workflow: inaayos muna ang mga layunin, audience at didactics bago sumulat ng anumang materyal, at sinusundan ito ng mga validation gate. Maaaring suriin ang isang draft mula sa isang pinangalanang learner persona upang tingnan ang [[cognitive-load-theory|kognitibong karga]] at ang ipinapalagay na naunang kaalaman. Editor-agnostic ang agent, na gumagawa ng mga configuration para sa Claude Code, Copilot, Codex, Cursor o isang web chat mula sa isang espesipikasyon, at ang repositoryo ay nagsisilbing isang halimbawang akda, na may hawak na anim na yunit na kurso tungkol sa EU NIS2 Directive at isang dokumentong naglalarawan kung paano ito ginawa.

## Mga tala at pag-iingat

Libre ang LiaScript, walang bayad na tier at walang kailangang account, at bukas na ginagawa sa ilalim ng BSD-3-Clause, kaya maaaring i-self-host at baguhin ito ng mga institusyon. Sulit tingnan ang Live Classroom feature bago ka umasa rito sa malaking sukat, dahil gumagamit ang real-time na sinkronisasyon ng pinagsasaluhang serbisyo kaysa sa purong lokal na rendering. Bata pa at bahagya pa lamang ang paggamit sa teaching agent, kaya ituring ito bilang gumaganang prototype kaysa sa isang sinusuportahang produkto.
