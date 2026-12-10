---
title: "Knowledge Spaces"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang libre at MIT-licensed na suite ng sampung Claude Code Agent Skills na gumagawa sa mga materyal ng kurso tungong knowledge graph ayon sa Knowledge Space Theory, mga adaptibong pagtatasa at mga planong personalisadong pagtuturo."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Knowledge Spaces** ay isang suite ng sampung Claude Code Agent Skills mula sa Vanderbilt Data Science Institute na nagsasakatuparan ng buong pipeline ng Knowledge Space Theory sa ibabaw ng sariling mga materyal ng isang kurso. Bigyan ito ng syllabus, textbook o dokumento ng pamantayan at kinukuha ng mga skill ang mga atomikong knowledge item, nagmumungkahi ng mga relasyong prerekwisito, bumubuo ng mga feasible knowledge state, at pagkatapos ay ginagamit ang estrukturang iyon para sa adaptibong pagtatasa at pagpaplano ng pagtuturo. Ang output ay isang JSON na [[knowledge-graph|knowledge graph]].

## Ano ang magagawa mo rito

Apat na yugto ang nag-aayos sa mga skill. Sinusuri ng domain analysis ang mga item at hinihiwa-hiwalay ang mga layunin ng pagkatuto; itinatayo ng structure construction ang relasyong prerekwisito at inililista ang mga feasible state, fringe at learning path; sinasaklaw ng application ang adaptibong pagtatasa gamit ang BLIM o PoLIM, ang paglikha ng personalisadong materyal at ang just-in-time na pagpaplano ng lektura; ina-update ng maintenance ang estruktura kapag nagbago ang [[curriculum-design|kurikulum]]. Sinusuri ng isang validation skill ang matematikal at pang-edukasyong katangian bago gamitin ang estruktura. Iniaangkla ng proyekto ang pipeline sa Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis at Evidence-Centered Design, na may bibliograpiyang mahigit 60 reperensya.

## Para kanino ito

Para sa mga gurong gustong makita ang estrukturang prerekwisito sa likod ng isang kurso, sa mga [[learning-design|instructional designer]] na bumubuo ng [[adaptive-learning|adaptibong]] landas, at sa mga developer na nangangailangan ng may-prinsipyong modelo kaysa sa basta-bastang pag-tag. Magagamit ng mga mananaliksik ang pipeline upang lumikha ng mga estruktura para sa pag-aaral, ngunit dapat nilang ituring ang mga resultang graph bilang mga haypotesis kaysa sa beripikadong modelo ng domain.

## Mga tala at pag-iingat

MIT-licensed ang repositoryo at libreng i-clone, ngunit hindi ito isang standalone na tool: nangangailangan ito ng Claude Code CLI at Python 3.9 o mas bago, at ang paggamit ng mga skill ay kumakain ng paggamit ng modelo ng Anthropic, kaya libre ang software samantalang hindi libre ang inference. Ang Claude ang gumaganap bilang domain expert kapag nagmumungkahi ng mga prerekwisito, at sinusuri ng validation skill ang panloob na matematikal at pang-edukasyong katangian, hindi kung tama ang mga relasyong iyon para sa isang partikular na kurikulum; kailangan pa ring suriin ng isang guro ang graph. Bata pa ang proyekto — tatlong commit, walang release, at 35 stars at 5 fork nang suriin noong 27 Nobyembre 2026 — at inililista ng sarili nitong tala sa kontribusyon ang empirikal na beripikasyon laban sa tunay na datos ng mag-aaral at ang integrasyon sa LMS bilang mga gawaing dapat pa ring gawin.

## Mga kaugnay na konsepto

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design]], [[intelligent-tutoring]]
