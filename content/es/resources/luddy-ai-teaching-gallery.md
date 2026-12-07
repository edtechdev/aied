---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "El índice curado de Akesha Horton con herramientas de IA para el profesorado y el estudiantado de la Luddy School (Indiana University): un consultor de auditoría de cursos, una actividad sobre respuestas de IA, once complementos para Canvas, un programa docente de seis meses y guías, casi todas con página en vivo y código fuente."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**Luddy AI Teaching Gallery** es el índice curado de Akesha Horton con trabajos de IA hechos para el profesorado y el estudiantado de la Luddy School of Informatics, Computing, and Engineering de la Indiana University. Mezcla programas en activo, herramientas que funcionan, prototipos y proyectos personales, y el subconjunto docente es la parte que un lector puede poner a trabajar. Cada elemento abre una página en vivo, y la mayoría de las herramientas se publican como repositorios separados en [github.com/akesha](https://github.com/akesha) en lugar de estar enlazadas desde la propia galería.

## Qué puede hacer con él

El elemento más sólido para el [[learning-design|diseño de cursos]] es **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), un consultor de IA que audita un curso en unos 45 minutos. Clasifica cada elemento calificado en *Bedrock*, el trabajo que el estudiantado debe asumir sin ayuda, y *Signature*, el trabajo en el que la IA es colaboradora, y luego puntúa cada uno por riesgo de sustitución por IA. Somete a prueba proyectos grandes frente a una IA perezosa y a un estudiante astuto, y termina con un Strategic Audit Report que incluye formulaciones sobre el estado de la IA listas para pegar en cada asignación. La página afirma que una persona aprueba cada calificación, que no se usa ningún detector de IA y que la herramienta opera dentro de las normas de datos de la IU.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) es la contraparte para el estudiantado: una auditoría estructurada de una respuesta de IA en la que quien aprende formula primero su propia respuesta, construye un [[prompt-engineering|prompt]] deliberado, marca qué acierta y qué falla la salida, la puntúa y la revisa. Exporta una «AI Use Note» que registra qué aceptó y qué rechazó quien aprende, lo que la convierte en un registro de [[process-oriented-assessment|proceso]] y no en una nota, y en una vía concreta hacia la [[ai-literacy|alfabetización en IA]].

La galería de **complementos para Canvas** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), código: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) reúne once herramientas HTML de un solo archivo — horario semanal, grafo de flujo de trabajo, tablero de sprint, calibración de estimaciones, retrospectiva. Cada una calcula algo a partir de lo que introdujo el estudiantado y se lo devuelve mientras el trabajo todavía puede cambiar, y ninguna guarda nada fuera del navegador del estudiantado.

El lado del profesorado incluye **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), código: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), un [[educational-development|programa de formación docente]] de seis meses, de octubre a marzo, con una muestra de trabajos en abril, que cuenta como final correcto una decisión defendible de *no* usar IA. Junto a él hay tres guías: una guía de campo con un asistente de preguntas y respuestas integrado, un centro de evidencias para profesorado de informática y una retrospectiva sobre 176 entradas de blog docente.

Las herramientas para el estudiantado abarcan práctica de juego de roles con IA para conversaciones profesionales ([akesha/scenario](https://github.com/akesha/scenario)), un tutor diseñado para negarse a dar la respuesta y tutoriales en el navegador sobre la terminal y Git.

## Para quién es

Profesorado y diseñadores instruccionales que deciden qué debe tocar la IA en un curso, y responsables de desarrollo docente que dirigen un programa de cohorte y no un taller de una hora. Las herramientas para el estudiantado encajan en un curso donde el objetivo es el [[evaluative-judgment|juicio]] sobre la salida de la IA y no la soltura con un modelo.

## Notas y advertencias

- **Una muestra, no una línea de productos.** La galería lo dice: algunos elementos son programas en activo, otros herramientas que funcionan y otros prototipos con datos simulados. La aplicación de tarot, el tablero de visión y los vídeos musicales de la misma página son trabajo personal.
- **Sin licencia y casi sin adopción.** Según lo leído el 28 de noviembre de 2026, los repositorios educativos no declaran licencia y no muestran estrellas; solo un repositorio de la cuenta lleva MIT. El código público es legible, pero no está licenciado para su reutilización.
- **La obra de una sola diseñadora.** No es un ecosistema mantenido con un canal de soporte, y los elementos oscilan entre herramientas publicadas y prototipos.
- **Las afirmaciones de cumplimiento son de la autora.** «WCAG 2.2 AA», «alineado con la política de datos de la IU» y «nunca detectores de IA» aparecen en las páginas; ninguna está auditada de forma independiente.
- **Course Coach aconseja, no aporta pruebas.** No puede demostrar que un rediseño mejore el aprendizaje, y sus recomendaciones heredan lo que digan los materiales de [[assessment|evaluación]] adjuntos.
- **Algunos elementos están restringidos.** Syllabus Studio exige un inicio de sesión de la IU, así que quienes están fuera de la universidad solo ven la descripción.
