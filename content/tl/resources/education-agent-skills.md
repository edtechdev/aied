---
title: "Education Agent Skills"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang aklatan ng 165 agent skill na nakaugat sa ebidensya, sumasaklaw sa pedagogy, learning science, kurikulum at pagtatasa, na nakapakete para sa Claude, Codex at Hermes."
url: https://github.com/GarethManning/education-agent-skills
author: "Gareth Manning"
author_url: https://www.garethmanning.com/
resource_type: [agent skill, collection of tools]
access: [free]
license: "CC BY-SA 4.0"
last_verified: "2026-09-23"
foundations: [learning-design, ai-literacy]
pedagogy: [active-learning, online-teaching-and-learning]
technology: [open-source]
audience: [instructors, administrators, instructional designers]
level: [k 12, higher ed]
confidence: high
connected_resources: [claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, ai-literacy, active-learning, online-teaching-and-learning, open-source, educational-development]
translation_of: "resources/education-agent-skills"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**Education Agent Skills** ay isang aklatan ng 165 agent skill para sa mga guro, lider ng paaralan, at mga taong gumagawa ng mga kasangkapan pang-edukasyon. Ang mga skill ay pinagsama-sama sa dalawampung domain na sumasaklaw sa pedagogy, learning science, [[curriculum-design|kurikulum]], pagtatasa at regeneration, at ang bawat isa ay isinulat upang i-load ng isang [[agentic-ai|agent]] kaysa basahin bilang isang dokumento.

## Ano ang magagawa mo rito

Nag-i-install ang mga skill sa Claude Code, Codex at Hermes, alinman bilang plugin o sa pamamagitan ng pagkopya ng mga folder, kaya gumagana ang parehong aklatan sa ilang agent surface. Isang hosted MCP server ang naglalantad ng koleksyon bilang mga kasangkapan para sa mga agent na hindi makapag-install ng skill nang lokal, at ang repository ay may kasamang registry at isang paunang buong bundle upang maipaglingkod ng server ang koleksyon nang hindi binabasa ang mga indibidwal na file sa oras ng deployment.

Ang natatanging pag-aangkin ng proyekto ay ang pagkakaugat nito: binabanggit ng mga skill ang ebidensyang pinagbabatayan nila, at ipinapakita ng kasaysayan mismo ng repository na ipinapatupad ang disiplinang ito kaysa ipinapahayag lamang, kabilang ang isang pinagsamang pagwawasto na nag-alis ng isang walang suportang attribution at nagtama sa paglalarawan ng isang nasubok na safeguard sa isang binanggit na pag-aaral.

## Mga tala at pag-iingat

Ang mga skill pang-edukasyon, dokumentasyon at materyales ng kurikulum ay lisensyado sa ilalim ng CC BY-SA 4.0, kaya bukas ang muling paggamit at pag-angkop samantalang kailangang dalhin ng mga derivative ang parehong lisensya. Dalawang detalye sa operasyon ang mahalaga kung ide-deploy mo ito. Ang hosted MCP endpoint ay nangangailangan ng mga token kaysa bukas sa sinuman, at dahil nagsisilbi ang server ng isang naka-commit na snapshot kaysa sa mga SKILL.md file, ang isang skill na idaragdag mo nang hindi muling binubuo at naka-commit ang bundle ay hindi lalabas sa live na server kahit pagkatapos ng redeploy. Ang aklatan ay ginawa ni Gareth Manning, isang edukador at curriculum designer, at ang mga tuntunin ng lisensya ay partikular na tumutukoy sa nilalamang pang-edukasyon.
