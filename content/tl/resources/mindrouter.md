---
title: "MindRouter"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang Apache-2.0 inference gateway mula sa University of Idaho na nangunguna sa isang cluster ng campus ng vLLM at Ollama GPU node sa likod ng isang OpenAI-compatible API, na nagdaragdag ng fair-share scheduling, per-user na token quota, SSO, audit logging at live na pagsubaybay sa GPU at enerhiya."
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [llm, open-source, edtech-platform]
translation_of: "resources/mindrouter"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Karamihan sa mga usapan tungkol sa AI sa kampus ay nagsisimula sa kung aling modelo ang bibilhin at tumitigil bago pa umabot sa mas mahirap na tanong: saan ito tumatakbo, sino ang nagsusukat ng paggamit, at sino ang makakakita ng mga log. Ang MindRouter ay isang sagot sa ikalawang tanong. Isa itong self-hosted gateway na nakatayo sa harap ng magkakaibang kumpol ng mga [[llm|LLM]] server (mga vLLM at Ollama node sa mga GPU na pag-aari ng institusyon) at naglalabas ng isang API na nagsasalita ng diyalektong OpenAI, Anthropic at Ollama, na nagsasalin sa pagitan ng mga ito upang patuloy na gumana ang umiiral nang client code.

## Ano ang magagawa mo rito

Itutok ang isang kasangkapan sa gateway sa halip na sa endpoint ng vendor. Sa likod nito, pinangangasiwaan ng MindRouter ang mga bahaging kailangan ng isang pinagsasaluhang deployment: fair-share scheduling na may weighted deficit round robin, per-user na quota sa token at request, role-based access na may opsyonal na SSO sa pamamagitan ng Azure AD/Entra, Google, anumang OIDC provider o SAML 2.0, at buong audit logging ng mga prompt, tugon at artifact. Nag-uulat ang isang GPU sidecar agent ng utilization, memory, temperatura at kuryente ng bawat node, kaya nakikita ng [[administrator|administrator]] ang gastos sa enerhiya bawat request at maaaring maayos na i-drain ang isang backend kapag may maintenance. Saklaw nito ang higit pa sa chat: embeddings, vision, paggawa ng larawan at video, [[speech-and-voice-technologies|text-to-speech]] at speech-to-text, dokumentong OCR. Nagpapadala rin ito ng mga MCP server at agent skill para sa mga coding assistant.

Ang argumento para sa isang kolehiyo ay ang siyang pinangalanan ng proyekto: [[institutional-ai-infrastructure|institutional AI sovereignty]]. Nananatili ang mga prompt at dokumento sa imprastrukturang pinapatakbo ng institusyon sa halip na dumaan sa cloud ng third party, na mas madaling ipagtanggol sa faculty senate o sa isang [[privacy|privacy]] office kaysa sa isang data processing agreement sa isang vendor. Kung nananatili ang argumentong iyon ay nakasalalay sa kung may mga GPU, kuryente at kawani ang institusyon. Ginagawang mapamamahalaan ng gateway ang lokal na pagho-host, hindi murang.

## Para kanino ito

Para sa research computing at central IT group na may umiiral nang kapasidad sa GPU, sa mga teaching and learning center na nais ng isang lugar para sukatin ang paggamit ng fakulti at mag-aaral, at sa mga administrator na naghahambing ng hosted enterprise platform laban sa sariling pagpapatakbo ng inference. Isa itong Docker Compose deployment na may dokumentadong SSO configuration at custom branding, at pinapanatili ito sa University of Idaho, kung saan inilahad ito ng may-akda sa PEARC '26; may 22 star at 3 fork ang proyekto noong Nobyembre 2026.

## Mga Tala at Paalala

Libre at [[open-source|open source]] sa ilalim ng Apache-2.0, ngunit lumilipat ang gastos kaysa mawala: hardware, kuryente, at oras ng kawani para patakbuhin ang kumpol. Bata pa ang software sa pamantayan ng imprastruktura, may tatlong contributor, isang pinagmulang institusyon at mga release na may bilang na daan-daan na tag, kaya dapat subukan ito ng isang kolehiyo sa tabi ng umiiral na serbisyo sa halip na gawing tanging daan patungo sa isang modelo. Walang nakalathalang ebalwasyon ng pag-uugali ng scheduling at quota sa ilalim ng totoong kargada ng kampus sa repository; ang PEARC paper ang dapat tingnan para sa sariling pagsasalaysay ng mga may-akda.
