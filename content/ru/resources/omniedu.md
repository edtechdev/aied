---
title: "OmniEdu"
created: "2026-11-29T11:41:17-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Открытые базовые модели для K–12 размером 4B, 9B и 27B, выпущенные вместе с набором инструкций, конвейером подготовки данных, конфигурацией дообучения и инструментарием для оценки."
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
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Автоматический перевод данной английской страницы, не проверенный носителем языка."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Автоматический перевод данной английской страницы, не проверенный носителем языка.*

**OmniEdu** — выпущенная часть проекта, описанного в [[omniedu-open-educational-foundation-models-2026|статье OmniEdu]]: три модели для K–12 размером 4B, 9B и 27B на бэкбонах Qwen, выпущенные вместе с набором инструкций из 69 999 примеров, шестиэтапным конвейером, который его создал, конфигурацией дообучения и инструментарием для оценки. Статья сообщает, какие баллы набирают модели; репозиторий — это то, что позволяет лаборатории или школьному округу развернуть их у себя и дообучить заново.

## Что с этим можно делать

Любой из трёх масштабов можно запустить самостоятельно. Веса BF16 занимают в сумме 8,46, 17,53 и 50,96 ГиБ в виде safetensors, а сборки FP8 сокращают загрузку на 37–44% (5,14, 11,09 и 28,30 ГиБ); ноябрьский выпуск Pro 2026 года добавил сборки GGUF для локального инференса. Репозиторий содержит рецепт vLLM для совместимого с OpenAI эндпоинта с контекстом в 32 768 токенов и отключённым режимом размышления, поскольку при обучении использовался шаблон без размышления. Пакет `omniedu` для Python оборачивает чат, ввод изображений, обучающие инструкции под конкретную задачу, пакетные прогоны JSONL и набор для оценки, охватывающий двенадцать образовательных и общих бенчмарков, с оцениванием открытых ответов. Набор инструкций загружается с Hugging Face как `core_v6_full_system_prompted`, а `data_preparation/` и `training/` содержат конвейер и конфигурацию LLaMA-Factory для [[llm-training-and-fine-tuning|дообучения]] с полным набором параметров.

## Для кого это

Преподаватели и исследователи, которым нужна воспроизводимая база для K–12, которую можно разобрать изнутри, а не вызов API; разработчики, строящие слой [[intelligent-tutoring|интеллектуального тьюторства]] или [[scaffolding|скаффолдинга]] на весах, которые они размещают сами; и группы, изучающие дизайн обучающего сигнала, поскольку каждый пример в наборе размечен по способности, а не по предмету или источнику.

## Примечания и оговорки

Код под лицензией Apache-2.0; веса и каждый сторонний набор данных и бенчмарк сохраняют собственные лицензии, поэтому коммерческое развёртывание требует отдельной проверки. Меньший объём загрузки FP8 не гарантирует меньший объём памяти при обслуживании — Transformers может распаковывать поблочные веса FP8 при загрузке, поэтому репозиторий и указывает на vLLM для этого формата, а визуальный энкодер остаётся неквантованным. Авторы заявляют, что баллы [[benchmark|бенчмарка]] не доказывают [[learning-gains|прироста обучения]] в классе и что результаты нуждаются в проверке преподавателем перед использованием с последствиями. Их собственные результаты неровные: проприетарная модель по-прежнему лидирует по доле побед в скаффолдинге, а диагностика состояния знаний упирается в потолок около 54%.
