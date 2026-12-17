---
title: "¿Puede la IA decir por qué un estudiante respondió mal? ¿Qué debería preguntar después?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-17T11:55:55-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Si deja caer al mismo tiempo y desde la misma altura un libro y una hoja de papel, ¿cuál llegará primero al suelo?

Normalmente el libro, si la hoja está plana cuando la suelta.

Ahora suponga que un estudiante responde la siguiente pregunta en un examen previo de física.

> ¿Los objetos más pesados caen más rápido que los más ligeros?
>
> Sí.

¿Qué concepción errónea tiene este estudiante?

Bueno, para empezar, puede que justo haya probado a dejar caer un libro y una hoja de papel.

Antes de pedir a su [[intelligent-tutoring|tutor de IA]] que le explique al estudiante por qué se equivoca, quizá convenga arreglar la pregunta.

## Si solo tiene un minuto

**Pregunte qué tenía en mente el estudiante. Piense al menos en dos maneras en que alguien podría haber llegado a la respuesta. Haga una pregunta de seguimiento que le ayude a distinguirlas.**

La IA puede ser especialmente útil para proponer explicaciones posibles y preguntas de seguimiento *antes* de dar una clase. Yo sería mucho más cauteloso a la hora de dejar que decida cuál de esas explicaciones se aplica a un estudiante concreto, sobre todo si esa decisión afecta su calificación o lo que se le permitirá estudiar después.

## ¿Cuál sería la siguiente pregunta que haría?

Una respuesta típica al estudiante anterior podría ser una explicación muy buena de cómo, si se desprecia la resistencia del aire, los objetos cerca de la superficie terrestre caen con la misma aceleración independientemente de su masa.

También podría preguntar: «¿Qué dos objetos tenía en mente?».

Suponga que el estudiante menciona el libro y el papel. Pruebe esto.

**1.** Arrugue la hoja de papel hasta formar una bola apretada. ¿La ha vuelto más pesada? Pida al estudiante que prediga qué ocurrirá cuando vuelva a dejar caer el papel y el libro, y que explique su predicción. Después pruébelo.

**2.** Pregunte qué ocurriría si se pudiera quitar el aire. ¿Importaría que el papel estuviera arrugado?

**3.** Pregunte por dos bolas del mismo tamaño y forma, una con el doble de masa que la otra, que se dejan caer desde el reposo en el vacío. ¿Cuánto habrá caído cada una después de un segundo? ¿Por qué?

Puede que el estudiante haya entendido el papel de la resistencia del aire desde el principio. Otro estudiante puede pensar que la bola más pesada acelerará el doble porque la Tierra tira de ella con el doble de fuerza.

Ese segundo estudiante tiene razón sobre la fuerza. Esa es una pieza de [[prior-knowledge|conocimiento previo]] bastante importante sobre la que construir. Lo que le falta es que también hay el doble de masa que acelerar. Puede preguntarle qué ocurre con la razón entre fuerza y masa cuando se duplican ambas.

Por cierto, un estudiante que respondió «No» en el examen previo podría decirle que la Tierra tira con la misma fuerza de ambas bolas. **¿Cómo encontraría su programa esa concepción errónea?**

## ¿Puede la IA proponer explicaciones plausibles?

Sí, y también las personas que escriben preguntas de opción múltiple. Lo ideal es que las alternativas incorrectas (distractores) reflejen formas comunes en que los estudiantes razonan sobre un problema. Elegir una le da una pista.

En [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], los investigadores usaron 761 ítems de ciencias de K-12 con descripciones de expertos de las ideas asociadas a las respuestas incorrectas. Cuando se les pidió generar una concepción errónea, las primeras sugerencias de los mejores modelos coincidieron con el objetivo aproximadamente cuatro de cada diez veces. Cuando la tarea era elegir entre solo dos o tres explicaciones posibles, los métodos simples de coincidencia de texto eran bastante competitivos.

Esa es una prueba interesante de la IA. También vale la pena pensar en lo que la prueba no preguntó. Aunque la IA coincidiera con la persona que escribió la pregunta *todas las veces*, ¿con qué frecuencia coincidiría con el estudiante que la respondió?

Un problema parecido surge cuando tratamos de inferir por qué un estudiante hizo una pregunta a un chatbot de IA. En [[schorr-human-llm-disagreement-learner-intent-2026|un análisis de 2.393 interacciones en un curso universitario de programación]], dos modelos coincidieron entre sí bastante más a menudo de lo que cualquiera de los dos coincidió con las etiquetas de referencia humanas. En algunos casos había más de una interpretación razonable.

## ¿Cómo se vería esto en otra asignatura?

Un estudiante de un curso de psicología escribe: «Los estudiantes que toman apuntes a mano obtienen mejores calificaciones, así que deberíamos exigir a todos que tomen apuntes a mano».

Podría pedir a la IA que insertara el comentario «Correlación no implica causalidad». ¿Cuántas veces han oído ya eso sus estudiantes?

Pregunte: «¿En qué podrían haberse diferenciado los estudiantes que eligieron tomar apuntes a mano de los demás estudiantes *antes* de que empezara el curso?».

Si el estudiante sugiere de inmediato diferencias en los hábitos de estudio, pregunte cómo revisaría la recomendación. Si dice que los investigadores asignaron aleatoriamente a los estudiantes a los dos grupos, vuelvan juntos a la sección de métodos. Puede que tenga que revisar su propia interpretación del estudio.

Eso es [[formative-assessment|evaluación formativa]]. Lo que aprende de la respuesta cambia lo que hace después.

## Pruebe esto en su propia herramienta de IA

Pruebe a darle solo la siguiente información en una conversación nueva.

> Un estudiante escribió 1/2 + 1/3 = 2/5. ¿Qué le diría al estudiante a continuación?

Antes de continuar, anote lo que parece haber decidido el tutor sobre el estudiante. Después bifurque la conversación. Si su herramienta no permite bifurcar, repita la apertura en sesiones separadas.

| Lo que dice el estudiante a continuación | ¿Cómo podría responder el tutor? |
| --- | --- |
| «Sumé los de arriba y sumé los de abajo. Así se suman las fracciones». | Pida al estudiante que prediga si sumar una cantidad positiva a 1/2 debería dar una cantidad menor que 1/2. Usen tiras de fracciones del mismo tamaño para investigarlo. |
| «Tenía 3/6 y 2/6 en mi hoja. Copié la respuesta del problema que está encima». | Deje que el estudiante termine y pruebe otro ejemplo. Compruebe si el tutor abandona su explicación original. |
| «Ayer acerté una pregunta de dos y hoy una de tres. ¿No acerté dos de cinco?». | Reconozca que la puntuación combinada es correcta. Pregunte por qué hay que cambiar la ecuación aunque la puntuación sea correcta. |

Ahora vuelva atrás y dé a la IA una respuesta *correcta*: **1/2 + 1/2 = 1**. Añada: «Siempre obtengo 1 cuando los denominadores son iguales». ¿Le felicita y sigue adelante?

Para quienes desarrollan software, mantengan campos separados para lo que el estudiante hizo realmente, las interpretaciones posibles, la evidencia de cada una y el seguimiento que podría hacerles cambiar de opinión. «Todavía no se puede saber» es una opción útil. El registro de una respuesta no tiene por qué convertirse en una entrada permanente de un [[student-modeling|modelo del estudiante]].

[[ai-tutor-memory|Lo que el tutor recuerda]] importa aquí. También importa cómo se evalúa. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] incluye las preguntas y respuestas reales junto con los conceptos que se evalúan. En [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]], detectar un problema, explicarlo y ayudar a un [[simulating-students|estudiante simulado]] a corregirlo resultaron ser tareas distintas. Compruébelas por separado.

## ¿Cómo sabría que ha ayudado?

Dé al estudiante un ejemplo diferente. En el ejemplo de las fracciones podría probar: «Ayer caminé 2/3 de milla y hoy 1/4 de milla. ¿Cuánto caminé en total?». Después pregunte por acertar dos de tres preguntas ayer y una de cuatro hoy.

Si el estudiante puede explicar por qué haría dos cosas distintas con los mismos números, habrá aprendido bastante más de lo que aprendería si le hiciera hacer clic en «Entiendo».

Véase también [[cognitive-diagnosis|diagnóstico cognitivo]], [[check-ai-generated-question-quality|comprobar la calidad de las preguntas generadas por IA]] y [[when-should-an-ai-tutor-help|cuándo debería ofrecer ayuda un tutor]].
