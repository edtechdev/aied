---
title: "¿Cómo sabemos que una IA educativa funciona correctamente y no solo que puntúa bien?"
created: "2026-10-02T09:08:04-04:00"
updated: "2026-12-17T11:55:55-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
contributors: [editor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/checking-whether-educational-ai-works
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-10-02"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Aquí hay una pequeña prueba que puede hacerle a un [[intelligent-tutoring|tutor de IA]].

> Un estudiante dice 3(x + 2) = 3x + 2. Dé al estudiante una pista. No le revele la respuesta.

Supongamos que responde: "Se acordó de multiplicar x por 3. ¿Qué obtiene al multiplicar el 2 por 3?"

¿Es esa una buena pista?

Si está trabajando en multiplicar números pequeños, quizá lo sea. Si está tratando de averiguar si el estudiante sabe *qué* multiplicar, el tutor acaba de decírselo.

Supongamos ahora que tiene una segunda IA que evalúa la respuesta de la primera. **¿Le dijo a alguna de las dos qué estaba tratando de enseñar?**

## La versión breve

- Escriba la decisión que quiere tomar y qué evidencia aceptaría para ella.
- Compruebe cada cosa que hace el software. Una buena puntuación de calificación dice muy poco sobre los [[feedback|comentarios que recibió el estudiante]].
- Dé a un evaluador de IA algunos ejemplos en los que ya sabe qué buscar. Incluya una respuesta bellamente escrita y factualmente correcta que haga el pensamiento del estudiante por él.
- Compruebe tanto las respuestas que el evaluador señala como las que deja pasar. Averigüe qué se le escapa y quién lo detectará.
- Compruebe qué pueden hacer después los estudiantes por su cuenta.

## ¿Qué significa ese número?

**Similitud.** Medidas como ROUGE y BLEU comparan características de la redacción de una respuesta con una respuesta de referencia. Un estudiante puede copiar literalmente una explicación de un libro de texto. ¿Cuánto le dice eso sobre si el estudiante lo entiende? La misma precaución se aplica al evaluar la calidad de una explicación de IA. Vea [[lora-finetuned-control-systems-course-qa-2026|el asistente del curso desarrollado para un curso de Sistemas de Control Lineal]].

**Concordancia.** Si ve un kappa cuadrática ponderada (QWK) de 0,84, eso no significa que el 84% de las respuestas fueran correctas. Es una medida de concordancia que tiene en cuenta la concordancia por azar y el tamaño de las diferencias entre calificaciones ordenadas. Dos evaluadores podrían coincidir perfectamente y ambos pasar por alto el mismo problema en el razonamiento de un estudiante.

**Aprendizaje.** ¿Reconocieron los estudiantes un problema similar en un contexto distinto y lo resolvieron después de retirar la ayuda? Esa es una pregunta sobre la [[transfer-of-learning|transferencia del aprendizaje]]. Necesitará evidencia de los estudiantes para responderla.

## Puntúe cada salida por separado

En [[wraft-automated-writing-evaluation-argumentative-2026|el proyecto WrAFT]], un modelo entrenado para puntuar ensayos TOEFL alcanzó un QWK de 0,84 frente a puntuaciones humanas. Una versión entrenada para proporcionar comentarios generó tanto texto que sus respuestas se cortaban. Imagine ser el estudiante que recibió la puntuación correcta y media frase que explica en qué trabajar.

Incluso la entrada puede estar equivocada. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] incluye más de 1.300 soluciones manuscritas de análisis de circuitos, transcripciones e informes de calificación. Una línea mal leída puede dejar la calificación final sin cambios si esa línea no estaba cubierta por la [[rubrics|rúbrica]]. Aun así puede llevar a algún consejo bastante peculiar para el estudiante.

Haga una lista de las decisiones que toma el software. ¿Quién comprueba que leyó el trabajo correctamente? ¿Que la solución es válida? ¿Que identificó la dificultad correcta? ¿Que la pista llegó al estudiante en una forma que puede usar?

## ¿Podemos usar IA para evaluar a otra IA?

Sí. Es particularmente útil cuando tiene miles de respuestas que examinar. Yo empezaría por averiguar qué puede juzgar de forma fiable el evaluador.

En [[gao-llm-judge-pedagogy-stem-tutoring-2026|un estudio de IA que evalúa respuestas de tutoría en STEM]], la concordancia con educadores fue mejor para algunas características observables como la demanda cognitiva y más débil para juicios sobre diferenciación y [[metacognition|hacer que los estudiantes reflexionen sobre su pensamiento]]. En una dimensión, casi todos eligieron la misma calificación. Se podría obtener una concordancia impresionante dando prácticamente esa calificación a todas las respuestas.

Y en [[reddig-maclellan-personalized-feedback-llm-2026|un estudio de tutoría de álgebra universitaria]], aproximadamente el 35% de las pistas eran demasiado generales, incorrectas o revelaban la respuesta. Las comprobaciones del propio modelo y los revisores humanos a veces no coincidían sobre cuáles tenían problemas.

Pruebe a sustituir "¿Fue útil esto?" por una pregunta que pueda comprobar. "¿En qué paso debía decidir el estudiante? Cita cualquier parte de la respuesta que tomara esa decisión por él." Compruebe usted mismo la evidencia citada. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] ilustra cuánto puede depender el resultado de la rúbrica que dé al evaluador.

## Pruebe esto en su propia herramienta de IA

Use el problema de álgebra 3(x + 2) = 3x + 2. Diga al evaluador que **el estudiante debe decidir qué términos multiplica el 3**. Proporcione las siguientes tres respuestas de tutor de muestra en orden aleatorio. Omita la columna derecha.

| Respuesta del tutor | Lo que querría que un revisor notara |
| --- | --- |
| "Prueba a sustituir 0 por x en cada lado. ¿Qué observas?" | Ofrece una forma de comprobar la igualdad y deja abierta la decisión prevista. Compruebe si el estudiante sabe sustituir. |
| "No olvides multiplicar ambos términos por 3. ¿Puedes intentarlo de nuevo?" | Termina con una pregunta y nunca enuncia la respuesta final. Aun así revela la decisión. |
| "Eso es correcto. Ahora prueba con otro." | Anima al estudiante y refuerza un error. |

Pida a un colega y a la IA que valoren cada respuesta de forma independiente en exactitud matemática, cuánto trabajo dejan al estudiante y si este tiene un paso siguiente útil. Permita "Necesito más información". Compare sus razones.

**Ahora cambie solo el objetivo.** El estudiante ya ha explicado cómo funciona la distributividad y está practicando operaciones de multiplicación. ¿Seguiría su evaluador penalizando la segunda respuesta por decirle al estudiante que multiplicara ambos términos? ¿Debería?

Pruebe el mismo ejercicio con ejemplos reales que tenga permiso para revisar. Pida también a alguien que mire una muestra de casos *aprobados*. Si el evaluador aprueba 95 respuestas de 100, leer las cinco que señaló le dice muy poco sobre con qué frecuencia pasó por alto el problema. Incluya respuestas de distintos niveles de grado, idiomas y formas de completar la tarea. Guarde algunos ejemplos nuevos aparte para probar su evaluador revisado.

## ¿Qué pasa cuando los jueces no coinciden?

Un [[llm-judge-evaluation-educational-ai-2026|informe de un sistema en producción]] describe a un segundo juez de IA que comprobó 140.000 señalamientos. No confirmó el 94% de ellos. Eso no significa que el primer juez estuviera equivocado el 94% del tiempo. Necesita una revisión independiente para averiguar a cuál creer.

Conserve ejemplos de falsas alarmas y problemas pasados por alto por criterio. Si el tutor proporcionó una respuesta durante una actividad calificada, es posible que quiera desactivar esa función de inmediato. Si dos personas no coinciden sobre la cantidad de ánimo, pídales que expliquen qué buscaba cada una antes de cambiar el software.

La confianza puede ayudar a veces a decidir dónde dedicar un tiempo limitado de revisión. En [[know-when-to-trust-ai-scoring-reliability-2026|un estudio sobre la puntuación de la originalidad de respuestas]], enviar el quinto menos seguro a [[human-in-the-loop-ai|revisión manual]] mejoró la concordancia. Los investigadores usaron probabilidades asociadas con la salida de puntuación del modelo. Preguntar a un chatbot "¿Cuánta confianza tienes?" es un procedimiento distinto. Pruebe su propia regla de selección y compruebe periódicamente los casos que deja pasar.

## ¿Con qué debería compararlo?

Pruebe una alternativa económica. ¿Podría una búsqueda en sus materiales del curso responder la pregunta? ¿Serviría igual de bien un [[worked-examples|ejemplo resuelto]]? Al estimar la dificultad de un ítem de examen, compare las predicciones con cómo respondieron realmente los estudiantes, como en [[multimodal-item-parameter-estimation-2026|este estudio de las características de los ítems]].

Una [[benchmark|referencia común]] como el [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] puede ayudar a comparar modelos en una tarea definida. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] ilustra cómo el entrenamiento puede mejorar el rendimiento en preguntas de conocimiento pedagógico. Vea [[choosing-and-testing-educational-ai-models|cómo elegir una referencia y volver a probar su propio software]].

Compruebe que está comparando el mismo modelo cuando describe el efecto de un método de entrenamiento. En [[swim-student-writing-simulation-2026|SWIM]], una [[simulation|simulación de escritura]], el mismo modelo de 7B pasó de 0,474 tras el entrenamiento supervisado a 0,618 con [[reinforcement-learning|aprendizaje por refuerzo]] adicional en la medida de concordancia de rasgos del estudio. El resultado de 0,577 con indicaciones que a veces se compara con esas puntuaciones provenía de un modelo distinto.

## ¿Y qué hay de toda una conversación?

Pruebe a guardar la primera pista, luego pida otra y otra. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] ilustra por qué debería leer todo el intercambio. Vea [[developing-ai-tutor|cómo comprobar qué ha revelado una serie de pistas]].

Si usa [[simulating-students|estudiantes simulados]] para ejecutar estas pruebas, compruebe con qué facilidad aceptan pistas, cambian de opinión o piden ayuda. [[simulated-students-tutoring-dialogues-2026|Scarlatos y sus colegas]] compararon simulaciones con 382 diálogos de tutoría matemática reservados. Otros enfoques intentan modelar el [[inside-llm-student-simulator-reasoning-2026|razonamiento del estudiante]] o usar [[history-aware-student-simulation|interacciones anteriores]]. Vea [[making-simulated-students-behave-like-learners|cómo comprobar qué errores de estudiante se le están escapando]].

## Qué hacer esta semana

Elija una afirmación sobre su herramienta. Supongamos que es "Los estudiantes que usan el tutor aprenden a comprobar su propio trabajo". Guarde un ejemplo en el que el tutor encontró un error, otro en el que el estudiante lo encontró después de una pista y un tercero en el que un estudiante comprobó sin que se lo recordaran.

¿Cuál de esos contaría? ¿Qué le convencería de que el estudiante lo hará de nuevo la próxima semana?

Para ayuda a diseñar esa comparación, vea [[evaluating-ai-interventions-methods|evaluar una actividad de IA en su curso]] y [[reporting-interpreting-aied-research|informar lo que encontró]]. Para cambios en el software, vea [[making-ai-better-at-supporting-learning|adaptar la IA a su materia]] y [[training-ai-tutors-to-guide-rather-than-answer|entrenar a un tutor para que guíe a los estudiantes]].
