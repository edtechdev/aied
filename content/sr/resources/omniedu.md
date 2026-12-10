---
title: "OmniEdu"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Отворени основни модели за K–12 у величинама 4B, 9B и 27B, објављени са смешом инструкција, податковним пајплајном, конфигурацијом дотеривања и комплетом алата за евалуацију."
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
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."

---


*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**OmniEdu** је објављена страна [[omniedu-open-educational-foundation-models-2026|рада OmniEdu]]: три K–12 модела величине 4B, 9B и 27B на Qwen основама, објављена заједно са смешом инструкција од 69,999 примера, шестофазним пајплајном који ју је произвео, конфигурацијом дотеривања и комплетом алата за евалуацију. Рад извештава какве резултате модели постижу; репозиторијум је оно што лабораторији или округу омогућава да их хостују и поново обуче.

## Шта можете да урадите с њим

Покрените било коју од три величине сами. BF16 тежине укупно имају 8.46, 17.53 и 50.96 GiB као safetensors, а FP8 верзије смањују преузимање за 37–44% (5.14, 11.09 и 28.30 GiB), уз Pro издање из новембра 2026. које додаје GGUF верзије за локалну инференцију. Репозиторијум испоручује vLLM рецепт за крајњу тачку сагласну с OpenAI-јем, с контекстом од 32,768 токена и искљученим размишљањем, јер је обука користила образац без размишљања. Python пакет `omniedu` обмотава ћаскање, унос слика, наставна упутства за поједине задатке, JSONL серије и комплет за евалуацију који обухвата дванаест образовних и општих бенчмаркова, са оцењивањем одговора у слободној форми. Смеша инструкција се учитава с Hugging Face-а као `core_v6_full_system_prompted`, а фасцикле `data_preparation/` и `training/` садрже пајплајн и LLaMA-Factory конфигурацију која стоји иза [[llm-training-and-fine-tuning|дотеривања]] свих параметара.

## За кога је намењен

За наставнике и истраживаче који желе репродуцибилну K–12 основу коју могу да прегледају, а не позив API-ју; за програмере који граде слој [[intelligent-tutoring|интелигентног подучавања]] или [[scaffolding|подршке]] на тежинама које сами хостују; и за групе које проучавају дизајн надзора, јер је сваки пример у смеши означен по способности, а не по предмету или извору.

## Напомене и ограничења

Код је под Apache-2.0; тежине и сваки податак и бенчмарк треће стране задржавају сопствене лиценце, па комерцијално размештање захтева посебан преглед. Мање FP8 преузимање не гарантује мању меморију при сервирању — Transformers може да декомпресује блоковски FP8 тежине при учитавању, због чега репозиторијум за тај формат упућује на vLLM, а визијска кула остаје неквантизована. Аутори наводе да резултати на [[benchmark|бенчмарку]] не утврђују [[learning-gains|напредак у учењу]] у учионици и да излази захтевају преглед наставника пре последичне употребе. Њихови сопствени резултати су неуједначени: власнички модел још води по стопи победе у подршци, а дијагноза стања знања не прелази 54%.
