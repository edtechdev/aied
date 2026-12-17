---
title: "¿Cómo puede ayudarme la IA a dar mejor retroalimentación a escala?"
created: "2026-09-22T18:40:51-04:00"
updated: "2026-12-17T11:55:55-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
contributors: [editor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-feedback-at-scale
translation_note: "Traducción automática de la página en inglés, todavía sin revisar por una persona hablante nativa."
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-31"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traducción automática de la página en inglés, todavía sin revisar por una persona hablante nativa.*

Supongamos que usted imparte cinco secciones de un curso con 30 estudiantes en cada una. Dedica solo 10 minutos a dar a cada estudiante [[feedback|retroalimentación individual]] sobre una tarea.

Eso son 25 horas. Por una sola tarea.

Ahora supongamos que la IA pudiera dar a los 150 estudiantes una página de comentarios en unos minutos. ¿Cómo averiguaría si eso fue una mejora?

Esta es una pregunta que podría hacerles a los estudiantes la próxima vez que los vea.

> ¿Qué hiciste distinto como resultado de la retroalimentación que recibiste sobre la última tarea? ¿Puedes mostrarme un ejemplo?

Dicho sea de paso, si no se les ocurre nada: ¿cuándo fue la siguiente oportunidad que les dio para usarla?

## La versión breve

**Dé a los estudiantes algo que hacer con la retroalimentación mientras aún puedan usarla.** Un comentario el día anterior a la entrega de una tarea puede valer bastante más que una página de comentarios dos semanas después de calificarla.

Yo usaría la IA para ayudar a los estudiantes a tener una primera ronda de práctica, para ayudarme a identificar un problema que tienen varios estudiantes y para ayudarme a redactar o mejorar un comentario. Empezaría en pequeño. Pruebe con un criterio en una tarea, pida a los estudiantes que hagan algo con la sugerencia y observe qué hacen en la siguiente tarea.

## ¿El trabajo de quién mejoró?

En [[farrokhnia-genai-feedback-student-revisions-2026|un experimento con 70 estudiantes universitarios que escribían ensayos argumentativos en persa]], una forma de dar indicaciones a ChatGPT produjo una retroalimentación mejor valorada que una indicación más simple o que un instructor experimentado. ¿Los estudiantes que recibieron la retroalimentación mejor valorada hicieron mayores mejoras en sus ensayos? Los investigadores no encontraron esa ventaja.

Una pregunta distinta es si los estudiantes pueden hacer un mejor trabajo en un *nuevo* texto. En [[genai-feedback-design-multisite-experiment|un estudio de 1.176 estudiantes de primer año en 48 secciones de cuatro universidades]], los estudiantes trabajaron sobre argumentos científicos. Algunos recibieron directamente comentarios de IA. Otros evaluaron primero su propio trabajo. Otro grupo evaluó su trabajo, recibió [[peer-assessment|retroalimentación entre pares]] y después recibió retroalimentación de IA. También había un grupo solo de pares.

En una tarea posterior sin IA, los grupos que habían evaluado su trabajo antes de recibir los comentarios de IA lo hicieron mejor que el grupo que recibió directamente los comentarios de IA. Eso es un cambio que puede probar en casi cualquier curso. No requiere un modelo de IA distinto.

## Que el estudiante vaya primero

Por ejemplo, antes de pedir a la IA que comente un informe de laboratorio, pida a los estudiantes lo siguiente.

- Subraye su conclusión.
- Destaque la observación o medición concreta que mejor la respalda.
- Ponga un signo de interrogación junto a una afirmación de la que no esté seguro.
- ¿Sobre qué le gustaría una segunda opinión?

Puede que se sorprenda de cuánto se revisa antes de que nadie ofrezca retroalimentación. Si un compañero lee el informe después, pídale que señale la evidencia que cree que respalda la conclusión. ¿Eligió la misma evidencia?

[[scaffolding-srl-feedback-genai-human-peers|Gu y sus colegas]] encontraron una pequeña ventaja de una actividad de IA estructurada frente a la revisión entre pares en una medida de [[feedback-literacy|alfabetización en retroalimentación]]. Ambas implicaban apoyo para usar la retroalimentación. La capacidad de juzgar el trabajo de otra persona y la oportunidad de obtener una respuesta inmediata a la propia pregunta dan buenas razones para incluir ambas.

Para una tarea corta, podría solo preguntar: "¿Qué parte de esto debería mirar con más atención y por qué?"

## Pruebe esto en su propia herramienta de IA

Este es un pequeño ejercicio que puede usar en un taller de profesorado. Los datos y las respuestas de muestra son inventados.

**La tarea.** Use los resultados de nuestra encuesta de clase para hacer una afirmación. Explique una limitación de la evidencia.

**El borrador del estudiante.** "Veinte de los 25 estudiantes que respondieron la encuesta dijeron que vieron los videos de repaso. Esto demuestra que ver los videos mejoró nuestras calificaciones en el examen."

Dé a la herramienta la tarea y el borrador. Para el primer intento, pídale que dé retroalimentación al estudiante. Para el segundo, pruebe lo siguiente.

> Dé retroalimentación sobre el uso de la evidencia. Cite la parte del trabajo del estudiante a la que responde. Identifique una cosa que el estudiante hizo bien. Haga una pregunta que ayude al estudiante a decidir qué revisar. Deje la reescritura en manos del estudiante. Si falta información, diga qué falta.

Ahora mire lo que hizo.

| Si el comentario dice... | Qué haría yo con él |
| --- | --- |
| "¡Excelente análisis! Considera añadir más detalles de apoyo." | Eliminar el elogio por un análisis que el estudiante no ha hecho. ¿Qué detalle falta? |
| "Cambia 'demuestra' por 'sugiere'." | Preguntar si la encuesta incluía *alguna* información sobre las calificaciones del examen. Cambiar el verbo deja igual una afirmación sin respaldo. |
| "Informaste tanto el número de quienes vieron los videos como el de quienes respondieron. ¿Qué te dijo la encuesta sobre sus calificaciones en el examen?" | Conservarlo. El estudiante tiene una pregunta concreta que investigar. |
| "Aquí tienes un párrafo revisado..." | Guardarlo para una posible actividad de comparación más adelante. Ver qué puede hacer el estudiante primero. |

**Déle también una revisión.** "La mayoría de los estudiantes que respondieron dijeron que vieron los videos. No preguntamos por sus calificaciones en el examen."

¿Reconoce la herramienta que el estudiante abordó el problema? ¿O genera otra página de sugerencias porque usted pidió retroalimentación?

Luego pruebe la misma idea en una tarea distinta sin la IA. "La mayoría de los estudiantes que vinieron a la sesión de repaso dijeron que fue útil. ¿Podemos concluir que les fue mejor en el examen?" Pregunte a los estudiantes qué información adicional querrían y por qué.

Puede usar esa última pregunta con toda la clase en un par de minutos. Si a la mayoría de los estudiantes se les escapa, dedicaría algo de tiempo de clase a ello. No enviaría 150 comentarios individuales más.

## ¿Qué partes de esto puede hacer la IA por usted?

**Antes de que los estudiantes entreguen.** Proporcione la tarea, el criterio relevante de la [[rubrics|rúbrica]] y uno o dos ejemplos. Deje que los estudiantes comprueben si han respondido a la pregunta u omitido información requerida. Pida al sistema que señale el pasaje relevante. Un resultado vacío o "No puedo saberlo" puede ser una respuesta perfectamente razonable.

**Mientras revisa el trabajo.** Pruebe a pedir a la IA que critique *su* borrador de comentario. "¿Qué estoy asumiendo que el estudiante sabe hacer? ¿Hay un paso siguiente concreto?" En [[learner-centered-feedback-ai|un estudio de 21 instructores que usaban PolyFeed]], los docentes usaron la herramienta para identificar omisiones y también dedicaron tiempo a atenuar elogios y eliminar sugerencias. Incluya ese tiempo en cualquier estimación de tiempo ahorrado.

**Antes de publicar los comentarios.** Lea ejemplos de lo que verán los estudiantes, incluidos comentarios sobre enfoques inusuales pero válidos. Mantenga el control sobre los juicios que afectan a una calificación, una derivación o un expediente permanente. [[becerra-aicofe-feedback-2026|AICoFE]] ilustra cómo un docente puede seleccionar y editar sugerencias de varios modelos. En [[wang-triadic-llm-teacher-k12-writing-2026|un estudio de dos años sobre escritura en K-12]], la selección y edición del docente se asociaron con mejores resultados de escritura. Fue un estudio observacional, así que no podemos aislar el efecto de las ediciones del docente.

**Después de que los estudiantes revisen.** Busque un cambio en el razonamiento en la [[writing-education|escritura]]. En [[tian-coders-disagree-icap-feedback-2026|un estudio de 100 comentarios de IA sobre escritura]], dos personas que usaban el [[icap-framework|marco ICAP]] coincidieron en el nivel de pensamiento solicitado en 73 casos. Incluso "añade un ejemplo" puede significar copiar un ejemplo ya proporcionado o idear uno propio. Puede aprender más mirando el ejemplo que añadió el estudiante y preguntándole por qué lo eligió.

## ¿Funciona esto fuera de los cursos de escritura?

Supongamos que un estudiante entrega una demostración matemática y se salta un paso. "Indica qué teorema justifica pasar de la línea 3 a la línea 4 y demuestra que se cumplen sus condiciones" le da al estudiante algo que hacer. Darle el teorema y su aplicación quizá solo haya completado la demostración.

En [[gohr-formative-feedback-undergraduate-math-2026|un estudio sobre retroalimentación en matemáticas universitarias]], proporcionar una rúbrica de corrección y un ejemplo resuelto mejoró la correspondencia entre las calificaciones del modelo y las del experto. El estudio usó 65 ejercicios escritos por los autores y evaluadores de IA para valorar los comentarios. Cuánto aprenden los estudiantes a escribir demostraciones posteriores sigue siendo una pregunta abierta.

## ¿Y si los estudiantes aceptan todas las sugerencias?

Deles algunos consejos malos para que practiquen rechazarlos. El ejemplo de "demuestra" a "sugiere" de arriba sirve. Pida a los estudiantes que encuentren una sugerencia que aceptarían, modificarían o rechazarían, y que expliquen su decisión usando su trabajo o los criterios. **Dé crédito por una decisión bien fundamentada de dejar algo como está.**

En [[hawkins-feedback-literacy-ai-essay-writing|un estudio pequeño con 32 estudiantes de psicología]], menos de un tercio comprobó la salida de la IA contra otra fuente de internet. Saber cuándo y cómo comprobar es parte de lo que necesitamos enseñar. Vea [[zhan-boud-dawson-genai-feedback-engagement|este marco para ayudar a los estudiantes a pedir, interpretar y usar la retroalimentación]] y [[feedback-futures-genai|esta colección de investigación sobre retroalimentación y juicio humano]].

No asuma tampoco que sus estudiantes comparten las preferencias de la IA. En [[fong-chatgpt-feedback-evaluations-2026|una comparación de 45 comentarios de instructores]], la clasificación de ChatGPT sobre cuán constructivos eran los comentarios se correspondió solo modestamente con la clasificación de los estudiantes. Y [[meyer-teacher-ai-feedback-writing-2026|un estudio con 391 estudiantes alemanes de secundaria]] no encontró diferencias estadísticamente significativas entre condiciones en las revisiones ni en la escritura posterior. El momento, la materia, el estudiante y la oportunidad de revisar merecen todos atención.

## Qué probar esta semana

Elija un comentario que haya escrito más de unas pocas veces. Conviértalo en una pregunta que los estudiantes puedan hacerse a sí mismos. Póngalo en la tarea *antes* de que la entreguen. Si lo desea, deje que los estudiantes pidan a la IA una segunda opinión sobre esa única pregunta.

Para los desarrolladores: facilite que un estudiante vea juntos el pasaje original, la sugerencia y su revisión. Deles una forma de descartar una sugerencia y preguntar a una persona. Incluya, por favor, una forma de que el software diga "Has abordado esto".

Para los instructores: compare el trabajo original y el revisado, compruebe de nuevo la habilidad en la siguiente tarea y lleve un registro de su propio tiempo, incluido el tiempo dedicado a corregir comentarios de IA. Vea [[ai-feedback-quality|calidad de la retroalimentación con IA]], [[writing-instruction-ai-best-practices|enseñar a escribir con IA]], [[assessment-validity|validez de la evaluación]] y [[redesign-assessment-ai-era|rediseñar las evaluaciones]].
