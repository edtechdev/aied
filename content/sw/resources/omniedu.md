---
title: "OmniEdu"
created: "2026-11-29T03:03:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Mifano huria ya msingi ya K–12 ya 4B, 9B na 27B, iliyotolewa pamoja na mchanganyiko wa maelekezo, mchakato wa data, usanidi wa urekebishaji mahususi na seti ya zana za tathmini."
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
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]

---


*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**OmniEdu** ni sehemu iliyotolewa ya [[omniedu-open-educational-foundation-models-2026|utafiti wa OmniEdu]]: mifano mitatu ya K–12 ya 4B, 9B na 27B juu ya migongo ya Qwen, iliyochapishwa pamoja na mchanganyiko wa maelekezo wenye mifano 69,999, mchakato wa hatua sita ulioizalisha, usanidi wa urekebishaji mahususi na seti ya zana za tathmini. Utafiti unaripoti alama ambazo mifano hupata; hazina ndiyo inayowezesha maabara au wilaya kuihifadhi na kuifunza upya.

## Unachoweza kufanya nacho

Endesha ukubwa wowote kati ya huo mitatu mwenyewe. Uzito wa BF16 jumla ni 8.46, 17.53 na 50.96 GiB kama safetensors, na matoleo ya FP8 hupunguza upakuaji kwa 37–44% (5.14, 11.09 na 28.30 GiB), huku toleo la Pro la Novemba 2026 likiongeza matoleo ya GGUF kwa uelekezaji wa ndani. Hazina ina mapishi ya vLLM kwa kiungo kinachooana na OpenAI kwa muktadha wa tokeni 32,768 huku uwezo wa kufikiri ukizimwa, kwa kuwa mafunzo yalitumia kiolezo kisichofikiri. Kifurushi cha Python `omniedu` hufunika mazungumzo, ingizo la picha, maelekezo ya ufundishaji mahususi kwa kazi, uendeshaji wa makundi ya JSONL na seti ya tathmini inayojumuisha benchmark kumi na mbili za kielimu na za jumla, pamoja na upangaji wa alama kwa majibu huru. Mchanganyiko wa maelekezo hupakiwa kutoka Hugging Face kama `core_v6_full_system_prompted`, na `data_preparation/` pamoja na `training/` vina mchakato na usanidi wa LLaMA-Factory unaoambatana na uendeshaji wa [[llm-training-and-fine-tuning|urekebishaji mahususi]] wa vigezo kamili.

## Ni kwa nani

Walimu na watafiti wanaotaka msingi wa K–12 unaoweza kurudiwa na kuukagua badala ya wito wa API; watengenezaji wanaojenga tabaka la [[intelligent-tutoring|ualimu makini]] au [[scaffolding|ngazi za msaada]] juu ya uzito wanaojihifadhi wenyewe; na vikundi vinavyosoma ubuni wa usimamizi, kwa kuwa kila mfano katika mchanganyiko umewekewa lebo kwa uwezo badala ya somo au chanzo.

## Vidokezo na tahadhari

Msimbo ni Apache-2.0; uzito na kila seti ya data na benchmark ya wahusika wengine hubaki na leseni zao, hivyo usambazaji wa kibiashara unahitaji mapitio yake. Upakuaji mdogo wa FP8 hauhakikishi kumbukumbu ndogo ya uendeshaji — Transformers inaweza kufungua uzito wa FP8 wa kikundi kwa kikundi wakati wa kupakia, ndiyo sababu hazina inaelekeza kwenye vLLM kwa muundo huo, na mnara wa kuona haupunguzwi namba. Waandishi wanasema kwamba alama za [[benchmark|benchmark]] hazithibitishi [[learning-gains|faida za kujifunza]] darasani na kwamba matokeo yanahitaji mapitio ya mwalimu kabla ya matumizi yenye matokeo. Matokeo yao wenyewe hayalingani: modeli ya umiliki bado inaongoza kiwango cha ushindi wa ngazi za msaada, na utambuzi wa hali ya maarifa unafikia kilele karibu 54%.
