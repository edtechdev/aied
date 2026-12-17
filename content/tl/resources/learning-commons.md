---
title: "Learning Commons"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Bukas na imprastrukturang AI para sa mga produktong pang-edukasyon: isang knowledge graph ng mga pamantayan at kurikulum, mga evaluator para sa pagmamarka ng output ng LLM, mga model-agnostic na agent skill para sa mga workflow ng guro, at Curriculum Sync para sa paglo-load ng kurikulum sa isang learning management system."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-11-04"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
translation_of: "resources/learning-commons"
source_updated: "2026-11-05T02:05:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Naglalathala ang **Learning Commons** ng tatlong bukas na kasangkapan para sa paglalagay ng mga feature ng AI sa ibabaw ng tunay na nilalaman ng kurikulum — isang **[[knowledge-graph|Knowledge Graph]]** ng mga pamantayang akademiko, kurikulum at pananaliksik sa agham ng pagkatuto, isang aklatan ng **Evaluator** para sa paghuhusga sa nalikhang teksto, at mga model-agnostic na **[[agentic-ai|Agent Skill]]** para sa mga karaniwang workflow ng guro — at nagpapatakbo ng isang platapormang nagdaragdag ng Curriculum Sync para sa paglo-load ng kurikulum sa isang [[edtech-platform|learning management system]].

## Ano ang magagawa mo rito

**Ihanay ang nalikhang nilalaman sa isang pamantayan.** Minomodelo ng Knowledge Graph ang mga pamantayan, [[curriculum-design|kurikulum]] at pananaliksik bilang mga entity at relasyon sa ilalim ng isang pinagsasaluhang schema. Maaaring hanapin ng isang produkto ang pamantayang dapat targetin ng isang item, tahakin ang mga relasyong prerekwisito, o iangkla ang nilalaman ng isang tutor sa kurikulum na dapat nitong ituro, nang hindi bumubuo at nagpapanatili ng sariling data pipeline.

**Markahan ang nalikhang output bago ito makita ng mga mag-aaral.** Sinusukat ng **Evaluator** ang mga katangian ng [[llm|output ng LLM]] — kompleksidad ng teksto, [[feedback|feedback]], pagtutugma sa pamantayan at mga matibay na kasanayan — at ipinapamahagi bilang Python at TypeScript SDK sa npm at PyPI. Sa praktika, gumagana ang mga ito bilang regression check kapag nagbago ang isang prompt o modelo, bilang paghahambing sa mga kandidatong modelo, o bilang filter sa mga nalikhang item at paliwanag.

**I-package ang isang workflow ng guro.** Pinagsasama-sama ng **Agent Skill** ang mga instruksyon, reperensya at [[guardrails|guardrail]] sa isang bukas at model-agnostic na format: isang check for understanding, tiered lesson differentiation, isang planong aralin na nakaayon sa pamantayan, at paghahanda ng aralin. Maaari silang ilagay sa isang agent framework o basahin bilang mga halimbawang template kung gaano karaming estruktura ang kailangan ng isang maaasahang workflow sa silid-aralan.

**Ilipat ang isang kurikulum sa isang learning management system.** Ang Curriculum Sync ang hakbang ng plataporma na gumagawa sa isang mapa ng pamantayan tungong isang bagay na aktuwal na magagamit ng isang kurso sa LMS.

## Para kanino ito

Para sa mga developer na gumagawa ng mga feature ng AI sa mga produktong pang-kurikulum at [[assessment|pagtatasa]], at sa mga pangkat sa kurikulum o pamantayan na nagbibigay ng datos na pinag-aayunan ng mga produktong iyon. Magagamit ng [[teacher-role|mga guro]] ang Agent Skill nang mag-isa, ngunit ang sariling paglalagay ng repositoryo ay imprastruktura para sa mga taong nagpapamahagi ng tool.

## Mga tala at pag-iingat

Hindi ginagawang bukas ang datos ng pagiging [[open-source|open source]]. MIT ang Knowledge Graph at ang code ng Evaluator at Apache-2.0 ang Agent Skill, samantalang ang bawat dataset ay may sariling label sa pag-access — Open, Open + Gated, o Gated — at ang Gated na nilalaman ay hindi saklaw ng mga bukas na lisensyang binabanggit ng repositoryo, kaya suriin ang katalogo ng dataset bago ipagpalagay ang mga karapatan sa muling paggamit. CC BY 4.0 ang nilalaman ng prompt ng Evaluator, ngunit ang annotated na CLEAR at PERSUADE 2.0 corpora na ginagamit nito ay CC BY-NC-SA 4.0. Nangangailangan ng account ang plataporma at ang mga dataset sa likod nito.
