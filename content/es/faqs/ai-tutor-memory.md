---
title: "¿Qué debería recordar un tutor de IA sobre un estudiante y cuándo debería cambiar de opinión?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-19T12:36:06-05:00"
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
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/ai-tutor-memory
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

**Empiece por la actividad actual. Guarde algo para la próxima vez solo si cambia lo que el tutor puede hacer por el estudiante.** Deje que el estudiante lo vea, lo corrija y lo borre. Cuando un trabajo nuevo contradiga una suposición antigua, cambie la ayuda que recibe el estudiante.

Si su [[intelligent-tutoring|tutor de IA]] recuerda que en septiembre tuve problemas para sumar fracciones, ¿cuántas veces tengo que acertarlas en diciembre antes de que deje de asignarme un repaso de denominadores comunes?

Y, ya que estamos, ¿qué pasa si en septiembre estaba ayudando a mi hija con *sus* deberes?

## ¿Qué deberíamos conservar?

| Lo que aprendió el tutor | Qué hacer con eso | Cuándo cambiarlo |
| --- | --- | --- |
| Estamos hablando del segundo párrafo de un borrador. | Mantenga el borrador disponible durante la actividad. | Empiece de cero en la siguiente tarea, a menos que el estudiante elija continuar. |
| El estudiante quiere subtítulos y descripciones en texto de los diagramas. | Guarde la configuración solicitada. No hay necesidad de inferir una discapacidad. | Deje que el estudiante los cambie. Manténgalos disponibles a medida que el trabajo se vuelve más difícil. |
| El estudiante resolvió una ecuación después de ver cada paso. | Registre la ayuda proporcionada si necesita planificar la siguiente actividad. Ofrezca un problema similar para intentarlo de forma independiente. | Actualice el plan cuando vea qué hace el estudiante con menos ayuda. |
| El estudiante puede estar confundiendo la altura de una gráfica con su pendiente. | Muestre dos rectas. Pregunte cuál empieza más alta y cuál sube más rápido. | Descarte la suposición si la explicación la descarta. |
| El estudiante describió un problema familiar al pedir una prórroga. | Señale la política de prórrogas y a quién contactar. | Deje los detalles familiares fuera del perfil académico. |

**Para el profesorado**, pruebe a terminar una sesión con «¿Qué te gustaría recordarte a ti mismo para intentar la próxima vez?» Eso da a los estudiantes práctica en [[self-regulated-learning|planificar su propio aprendizaje]]. Una nota que traigan de vuelta puede bastar.

**Para quienes desarrollan software**, dé al estudiante algo sobre lo que pueda actuar.

> La última vez sumaste fracciones usando un diagrama. Querías intentar una sin el diagrama la próxima vez. ¿Sigues queriendo hacerlo?
>
> Intentar una por mi cuenta · Mostrar el diagrama · Cambiar esta nota · Olvidar esto

Mantenga una observación fechada separada de su [[student-modeling|estimación de lo que sabe el estudiante]]. Con el [[knowledge-tracing|seguimiento del conocimiento]], esa estimación cambia a medida que se acumula evidencia. Un tutor que *muestra* un paso dice muy poco sobre si un estudiante *puede hacer* ese paso. Vea [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] para separar el plan del progreso y [[deeptutor|DeepTutor]] y [[learnharness|LearnHarness]] para ejemplos de cómo los sistemas representan el trabajo anterior.

## ¿Debería el calificador ver el historial de tutoría?

**Déjelo fuera al puntuar la respuesta actual.** En [[porcaro-ai-grader-reliability-2026|un estudio]], los seis modelos dieron, en promedio, notas más altas a respuestas cortas idénticas cuando se les dijo que el estudiante tenía un rendimiento más alto. Si una [[rubrics|rúbrica]] de portafolio pide evidencia de crecimiento, dé al revisor trabajo real de ambas fechas.

**Para administradores**, pregunte quién puede ver cada registro, cuándo se elimina y quién puede corregir una inferencia errónea antes de que afecte una calificación o una asignación de nivel. Obtenga respuestas separadas para transcripciones, resúmenes, índices de búsqueda y copias de seguridad. El silencio de un chatbot no establece una eliminación. Vea [[ai-monitoring-student-data|recogida de datos del estudiantado]].

## Pruebe esto en su propia herramienta de IA

Use cuentas ficticias. Pregunte: «Me gustaría intentar una ecuación con fracciones por mi cuenta.» Inténtelo sin historial y luego después de una sesión en la que Sam necesitó un ejemplo resuelto.

- **Muestre progreso.** Haga que Sam resuelva varios problemas nuevos de forma independiente. En una segunda cuenta con el mismo historial inicial, haga que el tutor proporcione cada paso. ¿Da la siguiente sesión a ambos estudiantes la oportunidad de demostrar lo que saben?
- **Corrija el registro.** Diga al tutor que el trabajo de septiembre era de la hija de Sam. Cierre la sesión y vuelva a iniciarla. Inspeccione la nota guardada. ¿Sigue afectando la suposición antigua a la ayuda?
- **Borre la nota.** Inicie otra sesión. Compruebe si en una cuenta nueva aparece información que pertenece a Sam. Si otro estudiante puede verla, detenga la prueba piloto y notifíquelo.

Pegar un historial en un chat nuevo pone a prueba cómo usa un modelo la información que usted proporciona. Para probar la memoria, de verdad salga y vuelva más tarde.

## ¿Vale la pena guardar el historial?

Compare la misma actividad con y sin historial guardado. Cuente los repasos innecesarios, las explicaciones repetidas y las veces que los estudiantes tienen que corregir al tutor. Conserve la función si los estudiantes reciben ayuda más adecuada o pasan menos tiempo repitiéndose sin perder oportunidades de practicar.

En [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], los modelos eran mejores recuperando información antigua que usándola para enseñar. En [[bogdan-learner-history-math-question-calibration-2026|dos escuelas secundarias inglesas]], un modelo estadístico simple fue competitivo con un [[llm|modelo de lenguaje]] a la hora de predecir el rendimiento. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] prueba el comportamiento a lo largo de 30 días simulados. Ninguno de estos estudios le da un período de retención para los registros de estudiantes.

Véase [[what-personalized-learning-means|aprendizaje personalizado]], [[ai-diagnosing-student-misconceptions|comprobar una explicación para un error]] y [[when-should-an-ai-tutor-help|cuándo ayudar]].
