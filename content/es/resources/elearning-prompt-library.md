---
title: "Biblioteca de prompts de eLearning y ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "Los dos repositorios de diseño instruccional de Sunil Iyer: una biblioteca de 22 prompts de IA listos para copiar y pegar, cada uno etiquetado con la teoría del aprendizaje que aplica, y ActionMap Prompt Studio, un generador que funciona solo en el navegador y convierte un objetivo de desempeño y un SOP en un prompt JSON y presenta la respuesta del modelo en una estructura accesible fija."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

La **Biblioteca de prompts de eLearning** es un repositorio de GitHub de Sunil Iyer que reúne [[prompt-engineering|prompts de IA]] escritos para diseñadores instruccionales, desarrolladores de eLearning y gestores de proyectos de L&D. Veintidós archivos de prompts se distribuyen en siete carpetas de categoría — [[learning-design|diseño instruccional]], desarrollo de contenido, Articulate Storyline y Rise, evaluación, gestión de proyectos, control de calidad y revisión, y medios de IA. Cada archivo es un bloque para copiar y pegar con marcadores de posición entre corchetes, y cada uno nombra la [[learning-theories|teoría del aprendizaje]] que aplica; un documento de referencia complementario enumera sesenta teorías en seis familias. El planteamiento del autor es que los prompts genéricos producen contenido que parece instruccional sin estar fundamentado en cómo aprenden las personas, y que etiquetar cada prompt con una teoría con nombre es lo que hace utilizable el conjunto.

**ActionMap Prompt Studio** es el compañero del mismo autor que funciona solo en el navegador, en [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Toma un objetivo de desempeño y un procedimiento de origen, selecciona una teoría primaria y otra secundaria del mismo conjunto de sesenta teorías, y ensambla un prompt maestro cuya salida está restringida a JSON. El prompt se copia a mano en Gemini, Claude o [[generative-ai|ChatGPT]]; la respuesta se vuelve a pegar; y una estructura de curso fija la convierte en un único archivo `.html` autocontenido. Nada se ejecuta en un servidor y no interviene ninguna clave de API.

## Qué puede hacer con ello

La biblioteca está organizada por tarea de producción y no por herramienta. Sus prompts de diseño instruccional cubren el análisis de brechas frente a la [[bloom-taxonomy|taxonomía de Bloom]], una auditoría de carga cognitiva, la conversión de notas de expertos en la materia (SME) en un plan de lección, la selección de una teoría, la planificación de un módulo de los nueve eventos de Gagné, el mapeo de acciones y una auditoría de accesibilidad UDL. Los prompts de contenido construyen esqueletos de storyboard, guiones de narración y una revisión de motivación ARCS. Los prompts de Storyline y Rise abordan la lógica de los desencadenadores, la secuenciación de bloques de Rise y las especificaciones de interacción HTML5; los prompts de evaluación cubren escenarios ramificados, bancos de preguntas y la planificación de la evaluación Kirkpatrick; y dos prompts de gestión de proyectos y dos de control de calidad completan el conjunto.

Los prompts son independientes de la herramienta —el README dice que funcionan en Claude, ChatGPT o Gemini— y la guía de contribución pide a cada autor de tres a cinco «Notas» breves con consejos de iteración.

El estudio convierte el mismo conjunto de teorías en una ruta de producción de tres pasos. Usted introduce el objetivo y el SOP; el motor de decisión elige las teorías e incorpora al prompt las reglas de verbos de la Taxonomía de Bloom revisada y un techo de legibilidad de grado 8; usted copia ese prompt en un modelo y vuelve a pegar el JSON. Después, la estructura aporta el diseño, de modo que un modelo que escriba un marcado deficiente no puede romper la página.

Su repositorio incluye dos exportaciones hechas a partir de un mismo documento de origen, un SOP de respuesta ante phishing: una página de estudio pasiva con tarjetas interactivas y calificación Correcto/Incorrecto, y una simulación con mapeo de acciones que se abre con un correo electrónico de un directivo suplantado e informa las consecuencias en una línea de tiempo. Ese par es la demostración más clara de la afirmación del autor, y es la comparación del propio autor, no una prueba independiente.

La salida es un único archivo HTML, que según el README sirve para el alojamiento web, para incrustarlo en Rise 360 o para envolverlo en SCORM.

## Para quién es

Para diseñadores instruccionales y desarrolladores de tecnología educativa que quieren un punto de partida etiquetado con una teoría en lugar de una caja de prompts vacía, y para equipos de L&D que construyen cursos en Articulate Rise o Storyline. Encaja con quien ya sabe qué teoría se ajusta a un proyecto y quiere el andamiaje del prompt. Es un conjunto de producción profesional orientado al aprendizaje de adultos y al [[professional-training|aprendizaje en el lugar de trabajo]], no una herramienta de aula para estudiantes.

El estudio encaja con la misma persona en una etapa posterior, cuando el entregable es un escenario y no un documento. Pide un procedimiento de origen, así que es una herramienta de trabajo o de cumplimiento normativo antes que una herramienta de enseñanza.

## Notas y advertencias

- **Los recuentos no coinciden.** La insignia del README de la biblioteca y su tabla de categorías dicen ambas 23 prompts; el repositorio contiene 22 archivos Markdown de prompts, y su propia tabla de índice se detiene en 22.
- **El etiquetado de teorías es un mapeo del propio autor.** Nada valida que un prompt aplique la teoría que nombra. «Basado en evidencia» y «listo para producción» son afirmaciones del autor, y cada salida sigue necesitando una revisión por un experto en la materia antes de entrar en un curso. La biblioteca de sesenta teorías del estudio es el mismo mapeo sin validar.
- **La accesibilidad es una afirmación, no una auditoría.** La estructura del estudio se describe como bloqueada y conforme a WCAG 2.1 AA, y no se informa de ninguna verificación de terceros. Trátela como un mejor punto de partida que una página escrita por un modelo, no como un registro de cumplimiento.
- **La comparación de la demostración es del autor.** Dos exportaciones de un mismo SOP muestran una página pasiva junto a una simulación con mapeo de acciones; no se mide si la segunda enseña más.
- **Las licencias difieren entre los dos.** La biblioteca de prompts tiene licencia MIT, es libre de copiar y adaptar con atribución. El repositorio del estudio no declara ninguna licencia, por lo que su código es legible pero no está licenciado para su reutilización.
- **Muy reciente y sin validar.** La biblioteca tiene un contribuidor y dos estrellas y se creó el 15 de noviembre de 2026; el estudio se creó el 26 de noviembre de 2026 con ocho commits y dos estrellas. No hay versiones publicadas de ninguno de los dos. Los recuentos de adopción son los leídos el 28 de noviembre de 2026.
- **Depende del modelo.** La calidad de la salida del estudio descansa en el JSON que devuelve un modelo; una respuesta malformada y una elección de teoría inadecuada llegan ambas a la estructura sin cambios.
