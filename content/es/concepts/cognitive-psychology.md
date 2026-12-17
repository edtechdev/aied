---
title: Psicología cognitiva
created: "2026-09-28T18:22:10-04:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Psicología cognitiva / cognitivismo** — la familia de teorías que explican el aprendizaje a través de procesos mentales internos —atención, percepción, memoria, razonamiento y metacognición— y no solo a través de la conducta observable. En la [[ai-education|IA en educación]], los supuestos cognitivistas sustentan las aportaciones más características del campo: los sistemas de [[intelligent-tutoring|tutoría inteligente]] que modelan el conocimiento de quien aprende, el [[knowledge-tracing|seguimiento del conocimiento]] y el [[cognitive-diagnosis|diagnóstico cognitivo]] que registran lo que una persona sabe, los diseños de [[feedback|retroalimentación]] basados en el diagnóstico de errores y toda la familia del [[student-modeling|modelado del estudiante y la instrucción adaptativa]]. El cognitivismo es el punto intermedio entre el [[behaviorism|conductismo]] (el aprendizaje como cambio conductual) y el [[constructivist|constructivismo]] (el aprendizaje como construcción activa de significado), y es la lente teórica más estrechamente ligada a la metáfora computacional de la mente que animó la AIED temprana.

## Preguntas para reflexionar

- Cuando piensa en el «aprendizaje», ¿se imagina un cambio en lo que alguien hace, o un cambio en lo que sabe y puede recuperar? ¿Cómo podría esa distinción cambiar la forma en que juzga si una herramienta de tutoría con IA funciona de verdad?
- La tutoría con IA se apoya en una «metáfora computacional»: tratar la mente como un sistema de procesamiento de información con límites de memoria. ¿Dónde resulta poderosa esa metáfora y dónde podría pasar por alto algo importante sobre cómo aprenden las personas?
- Una herramienta de IA hace que una tarea parezca sencilla: explica el siguiente paso, reduce la fricción y quien aprende rinde de maravilla mientras la usa. ¿Cuenta eso como [[teacher-role|enseñanza]] exitosa? ¿Cómo sabría si la persona puede hacerlo ahora sin la herramienta?
- La [[cognitive-load-theory|Teoría de la Carga Cognitiva]] distingue entre carga intrínseca, extrínseca y pertinente. Si estuviera diseñando un asistente de IA, ¿qué tipo de carga intentaría reducir deliberadamente y qué tipo tendría cuidado de NO eliminar?
- Si quien aprende sabe que puede delegar la memoria y el razonamiento en una IA, ¿cuándo es eso una estrategia inteligente y cuándo un atajo que impide el aprendizaje en silencio? ¿Qué determina la diferencia?
- El cognitivismo supone que el conocimiento puede descomponerse en componentes y rastrearse a lo largo del tiempo. ¿Qué podría perderse cuando reducimos la comprensión de una persona a un conjunto de componentes de conocimiento rastreables?

## Introducción

La psicología cognitiva es la [[learning-theories|tradición teórica del aprendizaje]] que lo trata como un cambio en representaciones mentales internas —conceptos, esquemas y procedimientos almacenados en la memoria— en lugar de un cambio en la conducta observable. Su vocabulario de procesamiento de información (atención, codificación, recuperación, memoria de trabajo limitada) aportó tanto el lenguaje diagnóstico de la dificultad de aprendizaje como la arquitectura que hay detrás de la [[intelligent-tutoring|tutoría inteligente]] y el [[knowledge-tracing|seguimiento del conocimiento]]: sistemas que infieren el estado interno de quien aprende y se adaptan a él. Sigue siendo el marco de referencia para la [[metacognition|metacognición]], las [[desirable-difficulties|dificultades deseables]] y el [[self-regulated-learning|aprendizaje autorregulado]].

[[seeing-cognitive-representations-eeg-reconstruction|Su et al. (2026)]] reconstruyeron imágenes a partir de la actividad EEG de quienes aprendían mientras veían vídeos de ciencias y encontraron que la fidelidad de la representación seguía el rendimiento en el test (coeficiente de regresión 0,8481; R² = 0,79), prueba directa de que una medida de la representación interna puede indexar la codificación.

## Ideas centrales

- **El aprendizaje es un cambio en las representaciones mentales internas.** El cognitivismo sostiene que aprender implica la adquisición, el almacenamiento y la reorganización del conocimiento en la memoria —conceptos, esquemas y procedimientos— y no solo un cambio en la respuesta observable. Lo que quien aprende *sabe y puede recuperar* importa, no solo lo que hace.
- **La metáfora del procesamiento de información (la metáfora computacional).** La mente se trata como un sistema de procesamiento de información con capacidades y cuellos de botella —[[item-response-theory|medición]] de la habilidad latente, límites de la memoria de trabajo, codificación y recuperación—, que es precisamente el modelo que hizo de la tutoría con IA (un programa informático que modela y se adapta a la cognición de quien aprende) un ajuste natural.
- **La atención y la memoria son limitadas.** La memoria de trabajo tiene capacidad limitada; el aprendizaje duradero exige codificar en la memoria a largo plazo mediante el repaso, la elaboración y la [[retrieval-spacing-interleaving|práctica de recuperación]]. Esto conecta el cognitivismo con la [[research-methods-aied|investigación]] sobre la [[cognitive-offloading|descarga cognitiva]] (delegar la memoria o el procesamiento en herramientas externas) y con la «brecha entre rendimiento y aprendizaje» cuando la IA evita la recuperación y la práctica.
- **La metacognición regula la cognición.** La [[metacognition|metacognición]] —supervisar y controlar el propio pensamiento— es un constructo claramente cognitivista, y explica por qué la calibración de cuándo apoyarse en la IA por parte de quien aprende importa para el aprendizaje (véanse [[cognitive-offloading|descarga cognitiva]] y [[self-regulated-learning|aprendizaje autorregulado]]).
- **El conocimiento es descomponible y rastreable.** La AIED cognitivista supone que el conocimiento de quien aprende puede representarse como componentes y rastrearse a lo largo del tiempo: el fundamento del [[knowledge-tracing|seguimiento del conocimiento]], el [[cognitive-diagnosis|diagnóstico cognitivo]] y la [[item-response-theory|teoría de respuesta al ítem]]. La rastreabilidad es también una regla de puntuación. Cuatro reglas de actualización del [[knowledge-tracing|seguimiento del conocimiento]] se aplican sobre las mismas secuencias de eventos de ASSISTments: acreditar cualquier finalización asistida declaró como dominados el 93,9% de los pares estudiante-habilidad, frente al 72,8% cuando las filas asistidas se leen como primeros intentos fallidos. Los pares que la regla indulgente declaró antes llegaron a una precisión sin ayuda de 0,709, frente a 0,857 donde las reglas coincidían ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). El modelo solo rastrea lo que la regla de evidencia le permite contar.

## El cognitivismo y la IA en educación

### El linaje cognitivista de la AIED

Puede decirse que el cognitivismo es la teoría más responsable de que la IA en educación exista. Los primeros tutores cognitivos (por ejemplo, los tutores de Anderson basados en ACT-R) [[embodied-learning|encarnaron]] el supuesto de que el aprendizaje podía modelarse como reglas de producción y de que un sistema podía rastrear qué reglas había dominado quien aprendía. Esto produjo la arquitectura canónica que todavía define el campo: un modelo de dominio, un [[student-modeling|modelo del estudiante]] que registra el estado de conocimiento de quien aprende y un modelo [[pedagogy|pedagógico]] que adapta la instrucción, todo ello de origen cognitivista. El [[knowledge-tracing|seguimiento del conocimiento]] moderno (bayesiano, de aprendizaje profundo y basado en TRI) y el [[cognitive-diagnosis|diagnóstico cognitivo]] continúan esta tradición. El mismo supuesto sostiene la [[intelligent-tutoring|tutoría inteligente]], el [[adaptive-learning|aprendizaje adaptativo]] y el [[personalized-learning|aprendizaje personalizado]], agrupados bajo el paraguas del [[student-modeling|Modelado del estudiante e instrucción adaptativa]].

### La carga cognitiva y el diseño de la instrucción

La Teoría de la Carga Cognitiva (TCC) es el marco cognitivista más ampliamente aplicado en el [[learning-design|diseño instruccional]]: distingue entre la carga intrínseca (la complejidad de la tarea), la carga extrínseca (la fricción de la presentación) y la carga pertinente (el esfuerzo de construcción de esquemas). Una IA bien diseñada debería reducir la carga extrínseca preservando el procesamiento pertinente; una IA mal integrada reduce las tres y deja tareas completadas con un aprendizaje vacío. El encuadre de la memoria de trabajo de la TCC también es central en los debates sobre la [[cognitive-offloading|descarga cognitiva]]: si la IA reduce la carga extrínseca nociva o cortocircuita el procesamiento pertinente que produce aprendizaje.

La carga registrada reflejó cómo se organizaba el esfuerzo, no cuánto se gastaba: entre 67 docentes en formación que diseñaban planes de clase con IA generativa, el grupo de mayor calidad no se diferenció en el esfuerzo declarado (2,85 frente a 3,26), pero sí declaró una menor demanda mental (3,09 frente a 4,03) y menor frustración (2,12 frente a 3,82) ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang et al. (2026)]]).

La Teoría Cognitiva del Aprendizaje Multimedia de Mayer (CTML, por sus siglas en inglés) aplica los mismos supuestos sobre la memoria de trabajo a los propios materiales, y sus prescripciones son inusualmente concretas: quien aprende rinde mejor con palabras e imágenes juntas que solo con palabras, cuando se excluye el material extrínseco, cuando la lección se segmenta y se ajusta al ritmo del usuario en lugar de presentarse como una unidad continua, cuando las palabras y las imágenes correspondientes aparecen cerca y al mismo tiempo, y cuando la narración es conversacional y con una voz humana cercana en lugar de formal o generada por máquina.

### La atención: medida constantemente, definida pocas veces

El cognitivismo situó la atención entre sus procesos centrales y luego dejó el término suelto, y la literatura sobre IA en educación ha arrastrado esa laxitud. En los estudios que aquí se recogen, el término nombra tres cosas distintas: hacia dónde apunta la mirada, si la mente permanece en la tarea y cuánto esfuerzo de control reclama la tarea. Cada una tiene su propia medida, y confundirlas es la razón por la que las cifras de exactitud viajan mal entre artículos.

La detección de la divagación mental muestra el costo de esa laxitud. Bodonhelyi y colegas revisaron 60 estudios y luego repitieron 14 conjuntos de datos bajo un único protocolo independiente de la persona: el AUC medio cayó del 87,6% informado al 59,1% una vez que el modelo se probó con estudiantes no vistos ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Todas las modalidades se mantuvieron por encima del azar y ninguna lo superó por mucho, que es el estado honesto del arte para [[sensor-and-gaze-analytics|detectar la atención]] en las aulas.

La atención es también un resultado del que se acusa al uso de IA de degradar, y la evidencia se divide por mecanismo. Entre 530 [[higher-ed|estudiantes universitarios]], las estrategias que coexistían con una menor distracción digital fueron las de autorregulación (fijación de metas, estructuración del entorno, gestión del tiempo) y no la fuerza de voluntad ([[decreasing-digital-distraction-college-online-learning-2026|Shi et al., 2026]]). Trece niños de seis a siete años y dieciséis adultos mantuvieron la misma conversación de cinco minutos con ChatGPT en un escáner; los adultos mostraron una conectividad intra-red más fuerte en las redes frontoparietal (F(1,27) = 8,77, P = 0,006) y de saliencia (F(1,27) = 5,65, P = 0,025), y los niños no ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al., 2026]]). Es una diferencia evolutiva pequeña en una sola tarea, no un veredicto sobre la capacidad de atención.

Para la práctica, la distinción importa: una herramienta que informa de «atención» suele informar de la mirada o de un clasificador de desconexión de la tarea, y ninguno de los dos autoriza la afirmación de que quien aprende está implicado o aprendiendo. Véase [[student-engagement|implicación del estudiantado]] para el lado del resultado.

### Cognitivismo frente a conductismo y constructivismo

- **Frente al [[behaviorism|conductismo]]:** el conductismo explica el aprendizaje como un cambio conductual observable mediante el refuerzo y la repetición mecánica; el cognitivismo insiste en las representaciones internas y rastrea los estados mentales. La práctica con IA suele mostrar una brecha de «constructivismo de nombre, conductismo de hecho», pero los diseños cognitivistas (modelado del estudiante, seguimiento del conocimiento) se distinguen de la mera práctica conductista de ejercicios y retroalimentación porque *representan el conocimiento inferido de quien aprende y se adaptan a él*, en lugar de limitarse a reforzar respuestas.
- **Frente al [[constructivist|constructivismo]]:** el constructivismo sostiene que quienes [[learners|quienes aprenden]] construyen activamente significado a través de la experiencia; el cognitivismo enfatiza la codificación precisa de un conocimiento y una habilidad (a menudo ya estructurados). El linaje cognitivista de la AIED (dominios estructurados, componentes de conocimiento explícitos) es a veces criticado como demasiado conductista o demasiado transmisivo por parte de los constructivistas, mientras que el cognitivismo responde que representar y rastrear el conocimiento es lo que hace posible una instrucción genuinamente adaptativa.
- **Frente a las [[learning-sciences|ciencias del aprendizaje]]:** el cognitivismo aporta los mecanismos con los que ese campo diseña —memoria de trabajo, codificación, recuperación, componentes de conocimiento descomponibles—, pero no está orientado al diseño en sí mismo. Explica cómo ocurre el aprendizaje; las ciencias del aprendizaje preguntan cómo construir entornos en los que ocurra y someten esos diseños a prueba empírica.

### La tensión de la era de la IA: la frontera del cognitivismo está bajo presión

La [[generative-ai|IA generativa]] a la vez amplía y cuestiona el cognitivismo. Lo amplía al hacer más potentes las representaciones del conocimiento (los LLM como motores de conocimiento que pueden rastrearse mediante el [[knowledge-tracing|seguimiento del conocimiento]] y adaptarse mediante el [[student-modeling|modelado del estudiantado]]). Lo cuestiona al complicar dónde «está» la cognición: cuando la IA realiza razonamiento, memoria e incluso funciones similares a la metacognición, el supuesto cognitivista de que el aprendizaje es procesamiento interno en la mente individual queda en entredicho, como argumentan la [[distributed-cognition|cognición distribuida]], la [[ai-cognitive-partner-co-regulation-learning|corregulación]] y los encuadres posthumanos, según los cuales la cognición puede distribuirse entre sistemas humanos y artificiales. Aun así, la pregunta cognitivista sigue siendo la central del campo: *¿interioriza el conocimiento quien aprende, o lo retiene la herramienta?* Esta es la cuestión de la descarga cognitiva y la brecha entre rendimiento y aprendizaje en su forma más pura.

Un experimento de 2026 da al lado de la memoria de esa frontera un modo de fallo concreto. Solo el 44,8% de 328 personas adultas que leyeron un resumen engañoso generado por IA identificaron después correctamente un detalle del vídeo, frente al 83,6% que leyó un resumen coherente. La etiqueta de IA o de persona no marcó ninguna diferencia, y tampoco la [[trust|confianza autoinformada en la IA]] ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger y Kohno, 2026]]). Es memoria de la fuente y no aprendizaje en el aula, pero un resumen fluido puede sobrescribir el registro que quien aprende tiene de la fuente, lo que importa para el estudio y la evaluación.

## Implicaciones para la práctica

1. **Diseñar para la interiorización, no solo para el rendimiento.** La AIED cognitivista debería evaluarse por si quien aprende puede recuperar y aplicar el conocimiento *sin* la herramienta, y no por el rendimiento asistido. Esta es la [[ai-misuse-learning-harm|brecha entre rendimiento y aprendizaje]] y la razón para medir la [[transfer-of-learning|transferencia]] sin asistencia.
2. **Representar a quien aprende, no solo responder.** Vincular un [[student-modeling|modelado del estudiantado]] y un [[knowledge-tracing|seguimiento del conocimiento]] estructurados al diálogo con la IA, de modo que el sistema se adapte al conocimiento inferido en lugar de responder con fluidez pero a ciegas.([[educlaw-bench-pedagogical-llm-agents-2026|Lee, 2026]])
3. **Respetar los límites de la memoria de trabajo.** Aplicar la Teoría de la Carga Cognitiva a la experiencia de usuario con IA: reducir la carga extrínseca (fricción, interfaces sobrecargadas) preservando el procesamiento pertinente ([[desirable-difficulties|esfuerzo productivo]], práctica de recuperación) en lugar de minimizar toda demanda cognitiva.
4. **Calibrar la metacognición.** Como la [[metacognition|metacognición]] gobierna cuándo eligen las personas descargar, enseñar la calibración (saber qué puede hacer uno de verdad sin ayuda) es una respuesta cognitivista a la dependencia excesiva (véase [[cognitive-offloading|descarga cognitiva]]).

El desarrollo es una cuestión aparte: estos mecanismos se tratan como estables, mientras que la [[developmental-psychology|psicología del desarrollo]] pregunta cómo cambian con la edad y qué implica eso para un uso de la IA ajustado a cada franja de edad.

## Concepciones erróneas

- **«Las representaciones mentales son inobservables, así que las afirmaciones cognitivas sobre el aprendizaje son supuestos.»** Reconstruir imágenes a partir del **EEG** de quienes aprendían durante vídeos de ciencias encontró que **la fidelidad de la representación seguía el rendimiento en el test** (coeficiente de regresión **0,8481; R² = 0,79**). La premisa cognitivista de la representación interna es medible, y la medición predijo el resultado.
- **«Un R² alto significa que la representación explica el aprendizaje.»** R² = 0,79 es una asociación fuerte entre la fidelidad y el rendimiento en el mismo material. No establece que elevar la fidelidad eleve el rendimiento, que es la afirmación de intervención.
- **«Los componentes de conocimiento son una ficción de modelado conveniente.»** La descomponibilidad es lo que hace posibles el [[knowledge-tracing|seguimiento del conocimiento]] y el [[cognitive-diagnosis|diagnóstico cognitivo]], y los métodos funcionan en la medida en que el supuesto se cumple. Tratarlo como ficción descarta la razón por la que los métodos producen estimaciones utilizables, mientras que tratarlo como un hecho exagera lo que un modelo ajustado dice sobre una mente.
