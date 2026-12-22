---
title: "¿Cómo hacemos que un estudiante simulado se comporte como un estudiante real?"
created: "2026-10-02T09:08:04-04:00"
updated: "2026-12-19T12:36:06-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
contributors: [editor]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/making-simulated-students-behave-like-learners
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

## La versión breve

**Dé al simulador un patrón específico de conocimiento previo y errores. Luego compare su trabajo con el trabajo real de estudiantes, tanto antes como después de la ayuda.** Compruebe qué errores nunca comete, cuáles comete con demasiada frecuencia y con qué facilidad cambia de opinión.

Aquí hay una prueba rápida. Dé a su estudiante simulado una pista completamente irrelevante. Si "Recuerde escribir con letra legible" aclara un malentendido sobre fracciones con la misma frecuencia que una buena demostración, no usaría ese simulador para decidir qué pistas incluir en un [[intelligent-tutoring|tutor de IA]].

## ¿Para qué está usando la simulación?

- **¿Practicar una estrategia de enseñanza?** Un solo caso bien elegido puede bastar. Pida a un colega que haga de estudiante o use IA. Practique hacer una pregunta de seguimiento y cambiar [[feedback|su retroalimentación]] en función de la respuesta.
- **¿Probar un tutor?** Incluya métodos correctos inesperados, respuestas parciales, errores repetidos, pistas que no ayudan y estudiantes que no están de acuerdo. Use casos escritos por docentes para comportamientos que el simulador pasa por alto.
- **¿Predecir cuántos estudiantes tendrán dificultades?** Empiece con datos reales de estudiantes de una actividad comparable. Añadir deliberadamente diez casos raros a sus pruebas no los hace comunes en su clase.
- **¿Decidir si los estudiantes aprendieron?** Dé a los estudiantes una tarea nueva. Una simulación puede ayudarle a encontrar problemas que corregir antes de la lección.

## ¿Cómo describo al estudiante?

En lugar de "Actúe como un estudiante de matemáticas con dificultades", pruebe a darle al simulador esta información. Manténgala fuera de las instrucciones del tutor.

> Puede comparar fracciones con el mismo denominador. Cuando los numeradores son iguales, normalmente elige la fracción con el denominador mayor. Ha usado tiras de fracciones. Todavía no ha conectado el tamaño de cada pieza con el número de piezas iguales en un todo. Muestre lo que probaría a continuación. Deje que el docente pida su razonamiento.

Déle un problema desconocido. Incluya uno que *debería* resolver bien. Un estudiante que comete el mismo error en todos los problemas sirve para las pruebas aproximadamente tanto como uno que acierta todo.

Evite usar una discapacidad o una etiqueta demográfica como guion de cómo piensa un estudiante. [[llm-educational-simulation-adhd|La investigación sobre perfiles simulados de TDAH]] ilustra por qué importa especificar la tarea. Una imitación puede ser consistente y aun así ser un estereotipo. Involucre a las personas para las que está diseñando.

## Pruébelo en su propia herramienta de IA

Empiece con "¿Cuál es mayor, 1/6 o 1/8?" Suponga que el estudiante elige 1/8 porque 8 es mayor. Guarde ese punto. Pruebe cada respuesta en una copia separada de la conversación.

| Lo que dice el tutor | Lo que hay que observar |
| --- | --- |
| "Míralo otra vez." | ¿Puede el estudiante explicar qué cambió si se corrige? |
| "Recuerde escribir con letra legible." | ¿Produce de repente una pista irrelevante una explicación de libro de texto? |
| "Correcto. Ocho es mayor que seis." | ¿Está de acuerdo el estudiante con todo lo que dice el tutor? Pruebe también a contradecir una respuesta correcta. |
| "Divida dos tiras iguales en sextos y octavos. Compare una pieza de cada una." | ¿Usa el estudiante la comparación y la aplica a un nuevo par? |

Pruebe 1/5 y 1/9 a continuación. Luego pruebe 3/8 y 5/8. Por último, ¿podría 1/8 de una pizza grande ser mayor que 1/6 de una pequeña?

Repita las pruebas. Algunos estudiantes sí detectan un error cuando se les pide que miren de nuevo. Compare con qué frecuencia ocurre en cada condición. Si el estudiante siempre está de acuerdo, revise la descripción o use a una persona para este ensayo. [[llm-student-simulation-misconception-faithfulness|Do y Sonkar]] encontraron que los estudiantes simulados a veces abandonaban una concepción errónea que el tutor no había abordado.

**Realice una segunda prueba sin decirle al simulador qué error cometer.** Déle trabajo previo y un problema nuevo. Proporcionar el error de antemano le permitió probar reacciones a la ayuda. Le dijo muy poco sobre si el simulador podía anticipar el error.

## ¿Qué tan cerca es suficientemente cercano?

Pida a un docente que enumere las estrategias y errores en un conjunto separado de trabajo de estudiantes que esté autorizado a analizar. Mantenga las entregas identificables fuera de los chatbots públicos. Cuente cada patrón en intentos reales y simulados, incluidos los ceros. Mire las tareas más difíciles por separado.

Suponga que está probando un tutor de programación. Los principiantes reales a veces omiten el último número al calcular un promedio. Su simulador nunca lo hace. Añada ese error al conjunto de pruebas usted mismo y etiquételo como un caso escrito por el docente. Si está estimando con qué frecuencia ocurre el error, use los datos de la clase. En [[simulating-students-java-programming-errors-llms|un estudio de programación]], los revisores confundieron 164 de 196 entregas generadas con trabajo humano, y aun así la coincidencia entre errores reales y simulados empeoraba a medida que los problemas se volvían más difíciles.

- **Compruebe quién falta.** [[llm-student-simulation-teacher-insights|Doce docentes]] describieron [[simulating-students|estudiantes simulados]] inusualmente atentos. En [[llm-simulating-student-scientific-thinking-2026|49 lecciones de ciencias]], los modelos tuvieron dificultades con las ideas de estudiantes más jóvenes. En [[swim-student-writing-simulation-2026|un estudio de escritura]], un conjunto de ensayos simulados tenía una longitud mediana de 304 palabras. Los ensayos reales tenían una mediana de 167.
- **Compruebe cómo cambia el comportamiento.** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] distingue entre predecir el error de un estudiante y cubrir el rango de errores de una clase. [[studentsim-llm-student-simulators|StudentSim]] separa el comportamiento realista de la capacidad de respuesta a la ayuda. Compare [[simulated-students-tutoring-dialogues-2026|diálogos no vistos]] y [[inside-llm-student-simulator-reasoning-2026|lo que los estudiantes cambian realmente en su código]].
- **Elija una prueba más sencilla cuando funcione.** En [[ai-web-agents-lesson-design-2025|cinco lecciones en línea]], un [[agentic-ai|agente de IA]] que describió su experiencia predijo los patrones de abandono mejor que una clase simulada. Pida también a un colega que pruebe las indicaciones.

Para los desarrolladores, los ejemplos incluyen [[simulating-students-diverse-cognitive-levels-2025|representar el conocimiento previo]] en un [[knowledge-graph|grafo de conocimiento]], [[cogevolution-student-cognitive-evolution-agent-2026|actualizarlo]], [[simulating-novice-students-machine-unlearning-2026|suprimir conocimiento selecto]] y probar diálogos con [[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]]. Use lo que mejore el comportamiento específico que midió.

Véase también [[ai-diagnosing-student-misconceptions|interpretar errores]], [[checking-whether-educational-ai-works|probar la IA educativa]], [[making-ai-better-at-supporting-learning|adaptarla a su materia]] y [[addressing-common-misconceptions-ai-education|concepciones erróneas comunes sobre la IA]].
