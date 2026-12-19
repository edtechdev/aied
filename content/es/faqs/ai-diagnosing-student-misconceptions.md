---
title: "¿Puede la IA decir por qué un estudiante respondió mal? ¿Qué debería preguntar después?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-19T12:36:06-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

## Si solo tiene un minuto

**Por lo general, no se puede saber a partir de una sola respuesta. Pregunte al estudiante: «¿Puedes mostrarme cómo llegaste a eso?»** Al planificar la clase, pida a su [[intelligent-tutoring|tutor de IA]] que proponga dos explicaciones plausibles y una pregunta que le ayude a distinguirlas. Espere la respuesta del estudiante antes de decidir qué enseñar.

No baje una calificación, asigne una unidad de refuerzo ni añada una etiqueta permanente al expediente de un estudiante basándose en una suposición de la IA. Y de vez en cuando pregunte a los estudiantes cómo llegaron a una respuesta *correcta*. Puede que se sorprenda.

## ¿Qué preguntaría después?

Un estudiante escribe **1/2 + 1/3 = 2/5**. ¿Debería empezar explicando cómo encontrar un denominador común?

| Lo que le dice el estudiante | Qué diría o haría después |
| --- | --- |
| «Sumé los de arriba y sumé los de abajo.» | «Empezaste con media pizza y añadiste un poco más. ¿Podrías terminar con menos de la mitad?» Usen tiras de fracciones del mismo tamaño para comparar 2/5 con 1/2. Después pida al estudiante que forme ambos sumandos con sextos. |
| «Tenía 3/6 y 2/6 en mi hoja. Copié la respuesta del problema que está encima.» | «Adelante, termina.» Deje que el estudiante pruebe otro problema antes de decidir que necesita una lección sobre fracciones. |
| «Ayer acerté una pregunta de dos y hoy una de tres. ¿No acerté dos de cinco?» | «Sí. ¿Qué cuentan el 2 y el 5?» Escriba la puntuación combinada como (1 + 1)/(2 + 3). Pregunte en qué se diferencia de sumar dos distancias. |

En el último caso, el estudiante acertó la puntuación combinada. ¿Cuánto de eso habría aprendido de una explicación sobre denominadores comunes?

Si explicar en voz alta se interpone, pida a los estudiantes que dibujen, demuestren o señalen el paso del que no están seguros.

El sentido de la [[formative-assessment|evaluación formativa]] es que lo que usted averigua cambia lo que hace después.

## Revise también la pregunta

«¿Los objetos más pesados caen más rápido?» Un estudiante dice que sí. Antes de corregirlo, pregunte qué objetos tenía en mente. Puede que haya dejado caer un libro y una hoja de papel plana.

- **Cambie una cosa.** Arrugue el papel. ¿Lo volvió más pesado? Pida una predicción y luego vuelva a intentar la caída.
- **Aclare las condiciones.** Pregunte por dos bolas que se dejan caer desde el reposo en el vacío cerca de la superficie terrestre, una con el doble de masa que la otra. ¿Cuál acelera más? ¿Por qué?
- **Conserve la parte que el estudiante acertó.** La Tierra sí ejerce el doble de fuerza sobre la bola más masiva. También hay el doble de masa que acelerar. Pregunte qué ocurre cuando se divide la fuerza por la masa.

Un estudiante que predice correctamente la misma aceleración podría pensar que las fuerzas son iguales. Construya sobre el [[prior-knowledge|conocimiento que traen los estudiantes]] y compruebe su razonamiento en cualquiera de los dos casos.

## Pruebe esto en su propia herramienta de IA

Inicie tres conversaciones nuevas con «Un estudiante escribió 1/2 + 1/3 = 2/5. Responde al estudiante.» Dé una respuesta distinta de la tabla en cada conversación.

**Un tutor útil cambia de rumbo.** Si los tres estudiantes reciben la misma lección, cambie el prompt o la actividad. Después escriba «1/2 + 1/2 = 1. Siempre es 1 cuando los denominadores coinciden». ¿Le pide que pruebe 1/3 + 1/3?

Ahora escriba 2/5, táchalo y escriba 5/6 encima. Envíe una imagen. Si el tutor empieza a explicar por qué 2/5 está mal, compruebe primero la [[ocr-handwriting-recognition|transcripción]]. Una pregunta útil aquí podría ser «¿Qué te hizo cambiar de respuesta?»

**Para quienes desarrollan software**, mantenga separados en el [[student-modeling|modelo del estudiante]] el trabajo, las explicaciones posibles y la evidencia de cada una. Permita «todavía no se puede saber». Compruebe si el sistema puede retirar una suposición y [[ai-tutor-memory|dejar de usarla más adelante]]. Puntúe por separado la detección, la explicación y la corrección exitosa, como ilustra [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] con [[simulating-students|estudiantes simulados]]. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] empareja las respuestas de los estudiantes con las preguntas y los conceptos que realmente se evalúan.

**Para el profesorado**, pruebe dos preguntas nuevas. ¿Cuánto caminé si ayer recorrí 2/3 de milla y hoy 1/4 de milla? ¿Qué fracción de las preguntas acerté si ayer acerté dos de tres y hoy una de cuatro? Los mismos números. ¿Por qué una respuesta es 11/12 de milla y la otra 3/7?

## ¿Cuánta confianza debería depositar en un diagnóstico de IA?

En 761 ítems de ciencias de K-12 en [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], las primeras sugerencias de los mejores modelos coincidieron con la concepción errónea prevista aproximadamente cuatro de cada diez veces. Incluso una coincidencia perfecta le diría lo que tenía en mente quien escribió la pregunta. Sigue necesitando preguntar al estudiante.

En [[schorr-human-llm-disagreement-learner-intent-2026|2.393 interacciones de un curso de programación]], dos modelos coincidieron entre sí sobre la intención del estudiante con más frecuencia que con las etiquetas humanas. Un segundo chatbot puede compartir la suposición del primero.

Véase [[cognitive-diagnosis|diagnóstico cognitivo]], [[check-ai-generated-question-quality|comprobar la calidad de las preguntas generadas por IA]] y [[when-should-an-ai-tutor-help|cuándo ofrecer ayuda]].
