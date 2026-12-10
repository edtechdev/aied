---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Отворени фундаментални модели за K–12 с 4B, 9B и 27B параметъра, публикувани заедно с инструкционната смес, конвейера за данни, конфигурацията за фино настройване и инструментариум за оценяване."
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
translation_note: "Автоматичен машинен превод на тази английска страница, който още не е проверен от носител на езика."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Автоматичен машинен превод на тази английска страница, който още не е проверен от носител на езика.*

**OmniEdu** е публикуваната страна на [[omniedu-open-educational-foundation-models-2026|статията OmniEdu]]: три модела за K–12 с 4B, 9B и 27B параметъра на базата на Qwen, публикувани заедно със сместа от 69,999 инструкционни примера, шестетапния конвейер, който я е произвел, конфигурацията за фино настройване и инструментариум за оценяване. Статията съобщава какви резултати постигат моделите; хранилището е това, което позволява на лаборатория или на училищен окръг да ги хоства и да ги обучи отново.

## Какво можете да правите с него

Пуснете сами всеки от трите размера. BF16 теглата заемат общо 8.46, 17.53 и 50.96 GiB като safetensors, а FP8 сборките намаляват изтеглянето с 37–44% (5.14, 11.09 и 28.30 GiB), като издание Pro от ноември 2026 добавя GGUF сборки за локален извод. Хранилището предоставя рецепта за vLLM за крайна точка, съвместима с OpenAI, с контекст от 32,768 токена и изключено разсъждение, тъй като обучението е използвало шаблон без разсъждение. Python пакетът `omniedu` обвива чат, вход на изображения, учебни инструкции за конкретни задачи, пакетни пускания по JSONL и набор за оценяване, обхващащ дванадесет образователни и общи бенчмарка, с оценяване на отворени отговори. Инструкционната смес се зарежда от Hugging Face като `core_v6_full_system_prompted`, а `data_preparation/` и `training/` съдържат конвейера и конфигурацията на LLaMA-Factory зад [[llm-training-and-fine-tuning|финото настройване]] с пълни параметри.

## За кого е

Преподаватели и изследователи, които искат възпроизводима база за K–12, която да прегледат, вместо извикване към API; разработчици, които изграждат слой за [[intelligent-tutoring|интелигентно обучение]] или [[scaffolding|скафолдинг]] върху тегла, които сами хостват; и групи, които изучават дизайна на надзора, тъй като всеки пример в сместа е етикетиран по способност, а не по предмет или източник.

## Бележки и уточнения

Кодът е под Apache-2.0; теглата и всеки набор от данни и бенчмарк на трета страна запазват собствените си лицензи, така че търговското разгръщане изисква отделен преглед. По-малкото FP8 изтегляне не гарантира по-малка памет за обслужване — Transformers може да разопакова блоково квантизираните FP8 тегла при зареждане, поради което хранилището препраща към vLLM за този формат, а визионната кула остава неквантизирана. Авторите заявяват, че резултатите на [[benchmark|бенчмарк]] не установяват [[learning-gains|учебни постижения]] в класната стая и че изходите изискват преглед от преподавател преди използване с последствия. Собствените им резултати са неравномерни: модел със затворен код все още води по дял на победите при скафолдинг, а диагностиката на състоянието на знанията достига най-много около 54%.
