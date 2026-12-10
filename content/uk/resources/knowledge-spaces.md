---
title: "Knowledge Spaces"
created: "2026-11-28T11:00:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Безкоштовний набір із десяти Claude Code Agent Skills під ліцензією MIT, який перетворює матеріали курсу на граф знань за теорією просторів знань, адаптивні оцінювання та персоналізовані плани навчання."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови.*

**Knowledge Spaces** — це набір із десяти Claude Code Agent Skills від Інституту науки про дані Вандербільта, який реалізує повний конвеєр теорії просторів знань (Knowledge Space Theory) на власних матеріалах курсу. Дайте йому силабус, підручник або документ зі стандартами — і навички видобудуть атомарні елементи знання, запропонують відношення передумов, побудують допустимі стани знання, а потім використають цю структуру для адаптивного оцінювання й планування навчання. Результат — JSON-[[knowledge-graph|граф знань]].

## Що з цим можна робити

Чотири фази організовують навички. Аналіз предметної області видобуває елементи й декомпозує навчальні цілі; побудова структури створює відношення передумов і перелічує допустимі стани, фронти й навчальні шляхи; застосування охоплює адаптивне оцінювання з BLIM або PoLIM, персоналізовану генерацію матеріалів і планування лекцій «саме вчасно»; супровід оновлює структуру, коли змінюється [[curriculum-design|навчальна програма]]. Навичка валідації перевіряє математичні та педагогічні властивості, перш ніж структуру використають. Проєкт обґрунтовує конвеєр теорією просторів знань, компетентнісною KST, формальним аналізом понять і проєктуванням на основі доказів (Evidence-Centered Design), з бібліографією з понад 60 джерел.

## Для кого це

Викладачам, які хочуть бачити структуру передумов за курсом, [[learning-design|проєктувальникам навчання]], які будують [[adaptive-learning|адаптивні]] шляхи, і розробникам, яким потрібна обґрунтована модель, а не ad hoc тегування. Дослідники можуть використовувати конвеєр для генерації структур для вивчення, але мають трактувати отримані графи як гіпотези, а не як валідовані моделі предметної області.

## Зауваження та обмеження

Репозиторій під ліцензією MIT і вільний для клонування, але це не самостійний інструмент: він потребує Claude Code CLI і Python 3.9 або новішого, а використання навичок споживає модельні ресурси Anthropic, тож програмне забезпечення безкоштовне, а інференс — ні. Claude діє як експерт предметної області, пропонуючи передумови, а навичка валідації перевіряє внутрішні математичні та педагогічні властивості, а не те, чи правильні ці відношення для конкретної навчальної програми; викладач усе одно має переглянути граф. Проєкт молодий — три коміти, жодного релізу, 35 зірок і 5 форків на момент перевірки 27 листопада 2026 року — і його власні нотатки про внесок перелічують емпіричну валідацію на реальних даних студентів та інтеграцію з LMS як роботу, яку ще належить зробити.

## Пов’язані поняття

[[adaptive-learning|Адаптивне навчання]], [[knowledge-graph|граф знань]], [[assessment|оцінювання]], [[personalized-learning|персоналізоване навчання]], [[learning-analytics|аналітика навчання]], [[curriculum-design|конструювання навчальної програми]], [[intelligent-tutoring|інтелектуальний тьюторінг]]
