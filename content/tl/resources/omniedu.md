---
title: "OmniEdu"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Mga bukas na foundation model para sa K–12 sa 4B, 9B at 27B, na inilabas kasama ang instruction mixture, ang data pipeline, ang fine-tuning configuration at isang evaluation toolkit."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **OmniEdu** ay ang inilabas na bahagi ng [[omniedu-open-educational-foundation-models-2026|papel ng OmniEdu]]: tatlong modelong K–12 sa 4B, 9B at 27B sa mga backbone ng Qwen, na inilathala kasama ng 69,999-halimbawang instruction mixture, ang anim na yugtong pipeline na gumawa nito, ang fine-tuning configuration at isang evaluation toolkit. Iniulat ng papel ang marka ng mga modelo; ang repository ang nagbibigay-daan sa isang lab o distrito na i-host at sanayin muli ang mga ito.

## Ano ang magagawa mo rito

Patakbuhin ang alinman sa tatlong sukat nang mag-isa. Ang BF16 weights ay umaabot sa 8.46, 17.53 at 50.96 GiB bilang safetensors, at ang FP8 builds ay nagbabawas ng download ng 37–44% (5.14, 11.09 at 28.30 GiB), na may November 2026 Pro release na nagdaragdag ng GGUF builds para sa lokal na inference. Nagpapadala ang repository ng vLLM recipe para sa isang OpenAI-compatible endpoint sa 32,768-token na konteksto na may patay na thinking, dahil gumamit ang pagsasanay ng non-thinking template. Binabalot ng isang `omniedu` Python package ang chat, image input, task-specific teaching instructions, JSONL batch runs at isang evaluation suite na sumasaklaw sa labindalawang pang-edukasyon at pangkalahatang benchmark, na may scoring para sa open-ended na sagot. Naglo-load ang instruction mixture mula sa Hugging Face bilang `core_v6_full_system_prompted`, at ang `data_preparation/` kasama ang `training/` ang may pipeline at LLaMA-Factory configuration sa likod ng full-parameter na [[llm-training-and-fine-tuning|fine-tuning]] run.

## Para kanino ito

Para sa mga instruktor at mananaliksik na nais ng maaasahang K–12 baseline na masusuri nila kaysa isang API call; sa mga developer na bumubuo ng [[intelligent-tutoring|intelligent tutoring]] o [[scaffolding|scaffolding]] na layer sa mga weight na sila mismo ang nagho-host; at sa mga grupong nag-aaral ng disenyo ng supervision, dahil ang bawat halimbawa sa mixture ay may label ayon sa kakayahan kaysa asignatura o pinagmulan.

## Mga Tala at Paalala

Apache-2.0 ang code; ang mga weight at bawat third-party na dataset at benchmark ay may sariling lisensiya, kaya nangangailangan ng sariling pagsusuri ang komersiyal na deployment. Hindi garantiya ng mas maliit na FP8 download ang mas mababang serving memory — maaaring i-decompress ng Transformers ang block-wise FP8 weights sa pag-load, kaya itinuturo ng repository ang vLLM para sa format na iyon, at nananatiling unquantized ang vision tower. Sinasabi ng mga may-akda na hindi pinatutunayan ng marka sa [[benchmark|benchmark]] ang [[learning-gains|pagkatuto sa silid-aralan]] at kailangan ng pagsusuri ng edukador ang mga output bago gamitin sa mahalagang desisyon. Hindi pantay ang sarili nilang resulta: nangunguna pa rin ang isang proprietary na modelo sa scaffold win rate, at umaabot lamang sa bandang 54% ang knowledge-state diagnosis.
