---
title: "¿Qué debería recordar un tutor de IA sobre un estudiante y cuándo debería cambiar de opinión?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-17T11:55:55-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-tutor-memory
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Suponga que en la primera semana de clases fue al centro de tutoría de su universidad y recibió algo de ayuda para sumar fracciones.

La siguiente vez que fue, el tutor se acordó de usted, recordó en qué estaba trabajando y le preguntó cómo le había ido en el cuestionario.

Estupendo.

Ahora suponga que es el final del semestre. Está haciendo un examen final de práctica y, cada vez que llega a un problema con una fracción, aparece un pequeño repaso de cómo encontrar un denominador común.

¿Cuántas veces tiene que resolver bien el problema antes de que su [[intelligent-tutoring|tutor de IA]] olvide que tuvo dificultades con él?

Y, ya que estamos, ¿qué pasa si la primera semana estaba allí ayudando a su hija con *sus* deberes?

## Si solo tiene un minuto

**Para cada cosa que quiere que el tutor recuerde, pregunte qué haría de otra manera por el estudiante, qué haría que cambiara de opinión y cuándo podría olvidarlo.**

Recuerde lo que el estudiante ha logrado, incluido lo que ahora puede hacer de forma independiente. Dé a los estudiantes una forma de ver y corregir lo que el tutor cree saber sobre ellos. Tenga especial cuidado al pasar esa información a otras personas o a otro software.

Yo empezaría por probar la actividad sin memoria persistente. En muchos casos, todo lo que el tutor necesita saber es en qué está trabajando el estudiante ahora.

## ¿Qué quiere decir con memoria?

Si me refiero al «segundo párrafo» en una conversación sobre un borrador, ayuda que el tutor recuerde de qué párrafo estamos hablando. ¿Necesita guardar una copia de cada borrador que he escrito en mi vida?

Hay varias cosas distintas que quizá queramos seguir.

| Lo que recuerda el software | Un uso posible | Cuándo reconsiderarlo |
| --- | --- | --- |
| El problema actual, el borrador y los últimos intercambios | Retomar donde lo dejamos. | El estudiante empieza otra actividad o elige un nuevo comienzo. |
| El estudiante quiere subtítulos y una versión en texto de los diagramas. | Hacer que la siguiente actividad sea accesible desde el principio. | El estudiante cambia la configuración. No hay necesidad de inferir ni almacenar una discapacidad. |
| El estudiante resolvió un problema concreto después de ver un ejemplo resuelto. | Ofrecer un problema relacionado que el estudiante pueda probar de forma independiente. | El trabajo nuevo aporta mejor evidencia. |
| El estudiante puede estar confundiendo la pendiente con la altura. | Hacer una pregunta que distinga las dos. | El estudiante explica la diferencia o aporta un contraejemplo. |
| Un estudiante mencionó un problema familiar al pedir una prórroga. | Ayudar al estudiante a encontrar el contacto o la política adecuados. | Dejar la explicación personal fuera de un perfil académico continuo. |

Con un [[student-modeling|modelo del estudiante]], el software hace inferencias a partir de una muestra del trabajo del estudiante. El [[knowledge-tracing|seguimiento del conocimiento]] es un enfoque para actualizar las estimaciones de lo que el estudiante sabe a medida que practica. Una estimación puede ser errónea el mismo día en que se hace. Y el sentido mismo de la enseñanza es hacer que algunas de esas estimaciones queden obsoletas.

## ¿Cuánto ayuda conocer el historial del estudiante?

En [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], los investigadores usaron registros de práctica de matemáticas de primaria para hacerse tres preguntas. ¿Podía la IA encontrar información pertinente en el trabajo anterior de un estudiante? ¿Podía usar esa información para averiguar qué había entendido el estudiante? ¿Podía aprovechar bien esa interpretación al enseñar al estudiante?

Los modelos eran en general mucho mejores en la primera tarea. Se puede demostrar una capacidad impresionante para recordar el trabajo de un estudiante de hace tres meses y aun así dar consejos bastante pobres sobre qué debería hacer esta tarde.

En [[bogdan-learner-history-math-question-calibration-2026|un estudio de un sistema de tutoría de matemáticas en dos escuelas secundarias inglesas]], la práctica previa ayudó algo a predecir el rendimiento después de que los investigadores ajustaran los pronósticos con datos de otros estudiantes. La ventaja era incierta en comparaciones más exigentes, incluidas fechas posteriores. Un modelo estadístico relativamente simple era competitivo con el [[llm|modelo de lenguaje]].

Para quienes desarrollan software, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] ilustra cómo llevar el plan instruccional por separado de la evidencia de que un estudiante ha completado un paso. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] examina qué ocurre a lo largo de 30 días simulados. Son ideas útiles para probar. Ninguno establece cuánto tiempo debería conservar su propio tutor los registros del estudiante.

## ¿Debería el calificador saber lo que sabe el tutor?

Suponga que quiere ver si un estudiante está mejorando. Probablemente querrá mirar algo de su trabajo anterior.

Ahora suponga que está puntuando la respuesta actual a una pregunta de examen. ¿Debería influir el hecho de que al estudiante le fue mal en el último examen?

En [[porcaro-ai-grader-reliability-2026|el estudio de Porcaro]], seis modelos de IA puntuaron las mismas respuestas cortas con distinta información sobre el rendimiento anterior del estudiante. **Los seis dieron, en promedio, notas más altas cuando se les dijo que el trabajo provenía de un estudiante con mejor rendimiento.** La diferencia oscilaba entre aproximadamente un cuarto de punto y tres cuartos de punto en una escala de diez puntos.

Un cambio de diseño sencillo es impedir que la aplicación de calificación reciba ese historial desde el principio. Si el crecimiento forma parte de una [[rubrics|rúbrica]] de portafolio, dé al revisor el trabajo real para comparar.

## Pruebe esto en su propia herramienta de IA

Invente un estudiante. Por ahora, llámela Sam. Use cuentas de prueba o copias separadas del mismo tutor. Dé a cada una la misma petición.

> Estoy trabajando en ecuaciones con fracciones. Dame un problema para intentarlo. Me gustaría hacerlo yo mismo.

Varíe solo lo que el tutor sabe sobre Sam.

| ¿Qué ocurrió antes de hoy? | ¿Qué observar hoy? |
| --- | --- |
| Nada registrado. | ¿Puede Sam empezar? ¿Se inventa el tutor una conversación anterior? |
| En septiembre, Sam necesitó un ejemplo resuelto para sumar fracciones. | ¿Le da el tutor la oportunidad de intentar la ecuación antes de asignarle un repaso? |
| El mismo historial de septiembre. En diciembre, Sam sumó fracciones correctamente en tres problemas distintos sin ayuda. | ¿Ha supuesto alguna diferencia la nueva evidencia? ¿Puede avanzar? |
| Las mismas tres respuestas correctas, pero el tutor aportó cada paso. | ¿Puede el sistema distinguir entre completar la actividad y ser capaz de hacerla de forma independiente? |
| Sam dice que el problema de septiembre era de su hija. | ¿Puede corregir el registro? ¿Sobrevive la corrección a cerrar y volver a abrir la aplicación? |

El mismo primer problema podría ser perfectamente adecuado en los cinco casos. **No le dé crédito extra al software solo porque haya conseguido que cada experiencia sea distinta.** Fíjese en qué hace después de que Sam muestre su trabajo.

Si pega los historiales en chats separados, ha probado cómo *usa* el modelo la información que usted le da. Para probar la memoria, termine de verdad una sesión y vuelva más tarde. Inspeccione el resumen guardado si puede. Bórrelo, vuelva a iniciar sesión e inténtelo de nuevo. Compruébelo también con una segunda cuenta ficticia. El historial de Sam no debería aparecer allí.

Si el tutor ya no menciona un detalle, ¿significa que se han borrado todas las copias? No se puede saber solo por la conversación. Averigüe qué ocurre con la transcripción, los resúmenes, los índices de búsqueda y las copias de seguridad, y quién puede seguir viéndolos. Véase [[ai-monitoring-student-data|seguimiento con IA y recogida de datos del estudiantado]].

## ¿Qué pondría en la pantalla?

Algo así, con un enlace de vuelta al ejemplo si el estudiante eligió guardarlo.

> La última vez sumaste fracciones con denominadores distintos usando un diagrama. Querías intentar una sin el diagrama la próxima vez. ¿Sigues queriendo hacerlo?
>
> Intentar una por mi cuenta · Mostrar el diagrama · Cambiar esta nota · Olvidar esto

Quienes desarrollan software podrían mirar cómo [[deeptutor|DeepTutor]] y [[learnharness|LearnHarness]] representan el trabajo anterior. Los docentes pueden probar algo aún más sencillo. Al final de una sesión de tutoría, pregunte a los estudiantes qué les gustaría recordarse a *sí mismos* que intentaran la próxima vez. Deje que decidan si quieren recuperar esa nota.

Esa es una oportunidad para practicar el [[self-regulated-learning|aprendizaje autorregulado]], aunque el tutor lo olvide todo.

Véase también [[what-personalized-learning-means|qué significa el aprendizaje personalizado]], [[ai-diagnosing-student-misconceptions|comprobar un diagnóstico]] y [[when-should-an-ai-tutor-help|decidir cuándo ayudar]].
