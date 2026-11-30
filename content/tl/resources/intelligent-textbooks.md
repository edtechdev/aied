---
title: "Pagbuo ng mga Intelligent Textbook (Building Intelligent Textbooks)"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Ang open-source na gabay ni Dan McCreary sa pagbuo ng mga intelligent textbook: mga online textbook na may paghahanap, nabigasyon, glosaryo, pagsusulit, concept graph at naka-embed na simulation, na ginawa gamit ang MkDocs Material at generative AI, kasama ang kaakibat na aklatan ng AI-generated na interaktibong MicroSim."
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Intelligent Textbooks** na site ay ang hakbang-hakbang na gabay ni Dan McCreary sa pagbuo ng *intelligent textbook* — mga online textbook na lumalampas sa static na PDF sa pamamagitan ng pagdaragdag ng paghahanap, nabigasyon sa site, glosaryo ng mga termino, talaan ng nilalaman, pamamahala ng pagsusulit, naka-render na pormula, preview sa social media, pagsuri ng link, at isang madaling ilarawang **concept graph** na nagpapakita ng lahat ng konsepto sa isang kurso at ng mga dependency ng mga ito. Nangangatwiran ang gabay na maraming kurso ngayon ang makikinabang sa de-kalidad na online textbook na may mga katangiang ito, at ipinapakita nito kung paano buuin ang mga ito gamit ang build system na [MkDocs](http://mkdocs.com/) na ipinares sa Material theme at generative AI upang lumikha at mapanatili ang nilalaman.

Ang mapagpasyang hakbang ay ang textbook na *isinulat sa Markdown at nililikha ng AI*, isang kongkretong halimbawa ng [[vibe-coding|AI-assisted authoring]] pattern na inilalapat sa [[curriculum-design|nilalaman ng kurso]]: sa halip na mano-manong panatilihin ang isang malaking site, inilalarawan mo ang kurso at hinahayaan ang generative AI na lumikha at mapanatili ang mga pahina, habang ang toolchain ang humahawak sa nabigasyon, paghahanap at concept graph. Isang kaakibat na aklatan ng [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) ang nagsasabing awtomatiko nitong nagagawa ang mahigit 90% ng mga gawaing kailangan upang makabuo ng level-2 textbook mula sa isang paglalarawan ng kurso.

## Isang kaakibat na mapagkukunan: MicroSims

Ang likas na kaakibat ng gabay na ito ay ang aklatang **MicroSims** ni McCreary sa <https://dmccreary.github.io/microsims/> (pinagmulan: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)), na nagbibigay ng mga interaktibong simulation na ini-embed ng isang intelligent textbook. Ang *MicroSim* (micro-simulation) ay isang simpleng interaktibong simulation na nalilikha gamit ang AI upang tulungan ang mga guro na ipaliwanag ang isang konsepto, at maaari itong i-embed sa isang intelligent textbook o sa anumang site na tumatanggap ng `iframe`. Tatlo ang dahilan kung bakit kakaiba ang MicroSims: **AI-assisted generation** (ginagawang shareable asset ng mga standardisadong design pattern ang isang natural-language na paglalarawan ng simulation), **universal embedding** (isang HTML `iframe` element lang ang naglalagay nito sa anumang pahina), at **transparent, modifiable code** (walang black box — isang click lang ay binubuksan ang sim sa isang web editor, at ang Creative Commons license ay nagpapahintulot sa karamihan ng guro na gamitin ang mga ito nang walang bayad sa lisensya). Nilikha ni Valerie Lockhart ang termino noong 2023 matapos niyang matuklasan na kayang bumuo ng mga simulation ang mga guro at mag-aaral gamit ang p5.js JavaScript library nang halos walang pagsasanay.

Naglalathala rin ang proyekto ng isang JSON Schema para sa metadata ng MicroSim upang makalikha ang mga AI tool ng mahahanap na deskriptor, na may faceted MicroSim registry sa roadmap. Isang papel sa pananaliksik na naglalarawan sa balangkas — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — ay nasa arXiv ([2511.19864](https://arxiv.org/abs/2511.19864)). Kabilang sa mga halimbawang simulation ang Bouncing Ball, Projectile Motion, String Harmonics, Conway's Game of Life, Euler's Formula at isang chart ng stock-market returns, na bawat isa ay tumatakbo nang live sa site.

## Para kanino ito

Para sa mga guro at instructional designer na gustong bumuo o mapanatili ang isang textbook ng kurso, lalo na sa mas mataas na edukasyon at propesyonal na pagsasanay, gayundin sa mga faculty developer at sinumang gumagamit ng generative AI upang sumulat ng nilalamang pang-edukasyon. Angkop ito sa mga edukador na komportable sa isang Markdown-at-Git na workflow (o handang matutunan ito) at nais na ang AI ang humawak sa plumbing ng site — paghahanap, nabigasyon, concept graph — upang makapagpokus sila sa pedagogy.

## Mga tala at pag-iingat

Ito ay gabay at toolchain ng isang praktisyoner, hindi isang peer-reviewed na pag-aaral — naglalahad ito ng isang workflow at ng sarili nitong rasyonal na pang-edukasyon ("intelligent textbooks guide students through concepts on their quest for knowledge") kaysa sa ebidensya ng mga kinalabasan ng pagkatuto. Ang papel sa pananaliksik ng MicroSim ang pinakamalapit sa empirikal na batayan, at ito ay self-published sa arXiv. Bukas ang source ng dalawang proyekto (ang intelligent-textbooks repo ay nag-uulat ng MIT license at 38 stars; ang MicroSims ay nag-uulat ng Creative Commons license at 13 stars) at aktibong pinapanatili. Tunay na kapaki-pakinabang ang concept graph at ang glossary-first na estruktura para sa discoverability, ngunit ipinapalagay ng gabay ang isang medyong teknikal na workflow sa pagsulat — MkDocs, Git at generative-AI tooling — na maaaring maging hadlang para sa ilang guro. Sa oras ng ingestion, nasa roadmap pa lamang ang registry para sa MicroSims, kaya ang paghahanap ng isang tiyak na umiiral nang simulation ay nakasalalay sa sariling paghahanap at nabigasyon ng site.
