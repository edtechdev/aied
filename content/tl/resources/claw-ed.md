---
title: "Claw-ED"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang local-first na AI teaching assistant na gumagawang nae-edit na draft ng aralin, materyal para sa mag-aaral at slide mula sa sarili mong kurikulum, gamit ang modelong ikaw ang pipili."
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]
translation_of: "resources/claw-ed"
source_updated: "2026-09-23T21:05:00-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Claw-ED** ay isang local-first na teaching assistant na gumagawa ng mga aralin mula sa sarili mong materyal sa kurikulum. Nag-aangkat ang isang guro ng kanyang mga pinagmulan, humihingi ng isang aralin, at nakakakuha ng nae-edit na draft kasama ang materyal na nakaharap sa mag-aaral at mga slide, na ginawa gamit ang alinmang modelong pinili ng guro kaysa isang nakapirming vendor.

## Ano ang magagawa mo rito

Ang workflow ay mula sa pag-angkat hanggang sa draft, pagsusuri at pag-export, at itinuturing ang mga draft bilang panimulang punto na ine-edit ng guro kaysa natapos na handout. Naka-queue at naibabalik ang mga job ng aralin, kaya ang isang mahabang generation na nabigo ay maaaring ipagpatuloy kaysa ipasimula muli, at maaaring i-download ang mga nagawang artifact. Inilalantad din nito ang mga kasangkapan nito sa isang [[agentic-ai|agent]] sa pamamagitan ng isang MCP server at makakakonekta sa Google Drive, kaya maaaring ikabit ito ng isang paaralan sa umiiral nang imbakan at iskedyul.

Sadyang model-agnostic ang proyekto. Idinodokumento nito ang mga lokal na Ollama model, ang mga tipid na ruta ng OpenRouter at ang mga hosted na opsyon nang magkatabi, at may petsa ang gabay nito sa modelo, na nagpapalinaw na ang mga rekomendasyon ay panimulang punto batay sa katalogo kaysa mga paghuhusgang iskor ng guro tungkol sa kalidad.

## Mga Tala at Paalala

Libre ang software at [[open-source|open source]] ito sa ilalim ng MIT license para sa orihinal na code nito, bagaman pinapanatili ng mga third-party component ang sarili nilang mga tuntunin, at ang pagpapatakbo nito ay nangangahulugan ng pagbabayad para sa sarili mong model inference kung gumamit ka ng hosted na modelo. Inilalagay ng proyekto ang sarili bilang teacher-reviewed na beta at tahasang sinasabi sa README nito na ang pagpasa sa CI nito ay hindi nagtatatag ng kalidad ng pagtuturo sa mga live na modelo, na siyang tamang paraan ng pagbasa ng isang berdeng test suite sa larangang ito: binibigyang-katwiran nito ang software, hindi ang [[pedagogy|pedagohiya]]. Pinapanatili ito ng MacxLabs at tumatanggap ng mga sample na aralin na sinuri ng guro bilang kontribusyon.
