---
title: "OmniEdu"
created: "2026-11-29T11:40:29-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Відкриті фундаційні моделі для K–12 на 4B, 9B і 27B, випущені разом з інструкційною сумішшю, конвеєром даних, конфігурацією дотончення та набором інструментів для оцінювання."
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
translation_note: "Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови.*

**OmniEdu** — це випущений бік [[omniedu-open-educational-foundation-models-2026|статті OmniEdu]]: три моделі для K–12 на 4B, 9B і 27B на основі Qwen, опубліковані разом з інструкційною сумішшю на 69 999 прикладів, шестиетапним конвеєром, що її створив, конфігурацією дотончення та набором інструментів для оцінювання. Стаття повідомляє, які оцінки отримують моделі; репозиторій — це те, що дає лабораторії чи округу змогу розгорнути їх у себе й перенавчити.

## Що з цим можна робити

Запускайте будь-який із трьох масштабів самі. Ваги BF16 у форматі safetensors разом важать 8,46, 17,53 і 50,96 GiB, а збірки FP8 зменшують завантаження на 37–44% (5,14, 11,09 і 28,30 GiB), причому Pro-випуск у листопаді 2026 року додає збірки GGUF для локального виконання. Репозиторій постачає рецепт vLLM для ендпойнта, сумісного з OpenAI, з контекстом на 32 768 токенів і вимкненим міркуванням, оскільки тренування використовувало шаблон без міркування. Python-пакет `omniedu` обгортає чат, введення зображень, предметні навчальні інструкції, пакетні запуски JSONL і набір для оцінювання, що охоплює дванадцять освітніх і загальних бенчмарків, з оцінюванням відкритих відповідей. Інструкційна суміш завантажується з Hugging Face як `core_v6_full_system_prompted`, а `data_preparation/` і `training/` містять конвеєр і конфігурацію LLaMA-Factory для запуску повнопараметричного [[llm-training-and-fine-tuning|дотончення]].

## Для кого це

Викладачі й дослідники, яким потрібна відтворювана база для K–12, яку можна розібрати зсередини, а не виклик API; розробники, які будують шар [[intelligent-tutoring|інтелектуального тьюторінгу]] чи [[scaffolding|скаффолдингу]] на вагах, які розміщують самі; і групи, що вивчають дизайн нагляду, адже кожен приклад у суміші позначено за здатністю, а не за предметом чи джерелом.

## Примітки та застереження

Код має ліцензію Apache-2.0; ваги та кожен сторонній набір даних і бенчмарк зберігають власні ліцензії, тож комерційне розгортання потребує окремого огляду. Менше завантаження FP8 не гарантує меншої пам’яті під час обслуговування — Transformers може розпаковувати поблоково квантовані ваги FP8 під час завантаження, тому репозиторій радить для цього формату vLLM, а візійна частина залишається неквантованою. Автори зазначають, що оцінки [[benchmark|бенчмарків]] не доводять навчальних [[learning-gains|приростів]] у класі і що результати потребують огляду освітянина перед використанням із наслідками. Їхні власні результати нерівні: пропрієтарна модель досі лідирує за часткою перемог у скаффолдингу, а діагностика стану знань сягає щонайбільше близько 54%.
