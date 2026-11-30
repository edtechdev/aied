---
title: "idstack"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang open-source na set ng labing-isang Claude Code skill na nag-a-audit ng isang kurso laban sa base ng ebidensya sa instructional design, na naglalagay ng evidence tier sa bawat rekomendasyon."
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**idstack** ay isang open-source na koleksyon ng labing-isang skill para sa [[learning-design|instructional design]] na nakaugat sa ebidensya, na ipinamamahagi bilang isang Claude Code plugin na may katambal na Chrome side-panel extension. Sa halip na bumuo ng isang kurso, nag-a-audit ito ng kurso: inuuri ng mga skill ang mga layunin laban sa rebisadong [[bloom-taxonomy|Bloom's taxonomy]], sinusuri ang constructive alignment sa pagitan ng mga layunin, gawain at pagtatasa, itinatampok ang mga problema sa cognitive load, at sinuri ang accessibility laban sa WCAG 2.1 AA at Universal Design for Learning. May tag na evidence tier ang bawat rekomendasyon, mula sa T1 para sa meta-analysis at randomized trial hanggang T5 para sa opinyon ng eksperto. Sinasabi ng proyekto na ang mga sipi nito ay kumukuha mula sa 108 peer-reviewed na pag-aaral sa labing-isang research domain; pag-aangkin ng proyekto mismo ang bilang na iyon, at inilalathala ang bibliograpiya nito sa Markdown kaya masusuri ito ng isang reviewer.

Pumapasok ang mga kurso sa pamamagitan ng Canvas API connection, IMS Common Cartridge file, SCORM package, PDF export mula sa authoring tool, o na-paste na dokumento. Naaalala ng isang pinagsasaluhang project manifest ang kurso sa pagitan ng mga sesyon, at may pipeline skill na nagkakawing sa mga yugto ng disenyo habang nilalaktawan ang tapos na gawain. Nag-uulat ang mga review laban sa walong pamantayan ng Quality Matters at sa Community of Inquiry framework, na naghihiwalay sa teaching, social at cognitive presence, at pagkatapos ay niraranggo ang mga rekomendasyon ayon sa bigat.

## Ano ang dapat mong malaman bago ito gawin

Nangangailangan ang plugin ng Claude Code at bash shell upang mai-install; hindi kayang patakbuhin ng PowerShell at cmd ang setup script, at inirerekomenda ang Python 3 para sa mga trend ng iskor. Nananatili sa project folder sa makina mismo ng mambabasa ang datos ng kurso, at lumalabas lamang ito sa pamamagitan ng isang integration na tinatawag ng gumagamit, gaya ng Canvas API call. Nangangailangan ang live inference ng Chrome extension ng sariling libreng Google AI Studio API key ng mambabasa, bagaman may simulation mode na nagpapakita nito nang wala ito. Inilalagay ng proyekto ang sarili bilang beta sa bersyon 3.5.1.0 at nagbabala sa mga breaking change sa pagitan ng mga minor na bersyon, at inilalathala ito sa ilalim ng GitHub account na savvides kaysa ng isang pinangalanang may-akda.
