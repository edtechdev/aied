---
title: Marco ICAP
created: "2026-09-28T18:22:28-04:00"
updated: "2026-12-28T08:02:50-05:00"
type: concept
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
translation_of: concepts/icap-framework
source_updated: "2026-12-26T06:40:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **El marco ICAP** (Interactivo–Constructivo–Activo–Pasivo) — una taxonomía de la implicación cognitiva desarrollada por Michelene Chi que clasifica la conducta de quien aprende en cuatro modos de cambio del conocimiento, ordenados de menor a mayor implicación cognitiva: *pasivo*, *activo*, *constructivo* e *interactivo*. En la [[ai-education|IA en educación]], ICAP proporciona a la vez un objetivo de diseño (construir herramientas que susciten una implicación constructiva e interactiva en lugar de un consumo pasivo) y una lente de evaluación (medir si [[learners|quienes aprenden]] y los sistemas de IA están implicados de verdad en los modos superiores).([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])([[icap-cognitive-engagement-llm-agents|Do, 2026]])

## Preguntas para reflexionar

- Piense en la última vez que «aprendió» algo viendo un vídeo o leyendo. El marco ICAP lo llamaría pasivo. ¿Qué retiene realmente de la exposición pasiva frente a lo que retiene al explicárselo a otra persona?
- ICAP ordena la implicación de pasiva a activa, constructiva e interactiva. ¿Dónde tienden a mantener a quienes aprenden las herramientas de IA que ha usado, y cuenta hacer clics en una práctica adaptativa como implicación real o solo como actividad?
- El cambio más trascendental es el de Activo a Constructivo: generar explicaciones o artefactos nuevos en lugar de limitarse a aplicar el conocimiento. ¿Por qué producir algo nuevo podría ser el paso que cambia de verdad la comprensión?
- Un estudio encontró que las personas expertas superan con creces a los modelos de IA al etiquetar niveles de implicación. Si los sistemas automatizados subestiman sistemáticamente la implicación, ¿cómo deberíamos tratar las métricas de «implicación» generadas por IA?
- ICAP muestra que una herramienta que responde por usted lo mantiene pasivo, mientras que una que le pide y le pregunta lo empuja hacia una implicación constructiva e interactiva. ¿Qué decisión de diseño tomaría para su estudiantado?
- El marco se usa tanto como objetivo de diseño como lente de evaluación. ¿Cómo podría usar ICAP en su propia docencia o diseño para saber si quienes aprenden están implicados de verdad y no solo activos?

## Introducción

ICAP se basa en el supuesto de que *lo que hace quien aprende* determina cuánto y qué aprende. El marco de Chi postula que, a medida que la implicación pasa de pasiva a activa, constructiva e interactiva, la naturaleza del cambio del conocimiento se profundiza: de almacenar, a atender, a integrar el conocimiento nuevo con el [[prior-knowledge|previo]], a cocrear conocimiento mediante el diálogo. Esto convierte a ICAP en una potente herramienta analítica para la IA en educación, donde la pregunta central de diseño es si la asistencia de la IA apoya o desplaza la implicación cognitiva de quien aprende.

## Los cuatro modos

| Modo | Conducta de quien aprende | Naturaleza del cambio del conocimiento |
|------|------------------|---------------------------|
| **Interactivo** | Diálogo con otra persona que aprende o con un agente, co-construyendo significado; p. ej., defender una postura, [[collaborative-learning|resolución colaborativa de problemas]] | Cocrear conocimiento nuevo mediante una actividad conjunta y recíproca |
| **Constructivo** | Generar una salida nueva más allá de lo dado; p. ej., autoexplicarse, comparar, reflexionar, dibujar | Integrar información nueva con el conocimiento previo para producir una comprensión novedosa |
| **Activo** | Manipular el material o actuar sobre él; p. ej., tomar apuntes, subrayar, hacer una pausa para pensar | Atender y almacenar información, a veces sin una integración profunda |
| **Pasivo** | Recibir información sin una acción manifiesta; p. ej., escuchar una clase, leer | Almacenar información, con un procesamiento adicional limitado |

## ICAP en la IA en la educación

Las habilidades de interrogación y verificación pueden importar más que la técnica de prompting. [[ding-learning-large-language-beyond-prompt-2026|Ding et al. (2026)]] proponen el modelo HIIC (Human to Initiate, Interact and Critique) y usaron ICAP para clasificar las preguntas de seguimiento que 40 estudiantes de grado en un curso introductorio de física hicieron a ChatGPT al revisar ítems de examen fallidos. La mayoría se detuvo tras la primera respuesta o hizo preguntas superficiales, y casi la mitad no aportó ninguna fuente al juzgar las respuestas. El estudiantado cuyas preguntas fueron más activas y constructivas mostró mayores ganancias de aprendizaje. El estudio correlaciona la calidad de las preguntas con las ganancias y no prueba directamente un entrenamiento.

[[gokcearslan-plagiarism-genai-icap-profiles-2026|Gökçearslan et al. (2026)]] usaron ICAP como lente interpretativa y no como tipología medida. Su encuesta a 337 estudiantes de grado en Türkiye clasificó quince propósitos declarados de IA generativa en componentes pasivos, activos, constructivos e interactivos, y después ejecutó un análisis de perfiles latentes que respaldó tres perfiles provisionales. Esos perfiles vinculaban la alfabetización en IA y la mentalidad de crecimiento con la amplitud de uso y el respaldo del plagio con IA generativa: el grupo más pequeño y de uso más amplio respaldaba menos la mala conducta, mientras que el grupo de menor alfabetización la respaldaba más. Los autores presentan los perfiles como hipótesis, ya que el uso declarado no establece implicación cognitiva.

### Un objetivo de diseño para las herramientas de IA

ICAP replantea la pregunta central de diseño para la IA en la educación: una herramienta de IA que *responde por* quien aprende lo mantiene en los modos pasivo/activo, mientras que una herramienta que *pide, pregunta y [[scaffolding|andamia]]* puede empujar a quien aprende hacia una implicación constructiva e interactiva. Esto alinea ICAP con el enfoque [[constructivist|constructivista]] de la [[pedagogy|pedagogía]] y con la investigación sobre [[active-learning|aprendizaje activo]].([[multimodal-learning-genai|Varga-Atkins, 2026]])([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])

### Una lente de evaluación para los agentes de IA

ICAP también sirve como [[educational-measurement|marco de medición]]. En un estudio, los investigadores ampliaron ICAP a una escala de 7 puntos para caracterizar la implicación cognitiva en el diálogo colaborativo y después compararon anotadores humanos entrenados con el etiquetado basado en [[llm|LLM]] (aprendizaje en contexto, [[prompt-engineering|prompting]] de cero ejemplos y agentes reflexivos). La fiabilidad interevaluador humana (kappa = 0,906–0,998) superó con creces la anotación con LLM (kappa = 0,541–0,609), lo que destaca el papel de ICAP —y sus límites actuales— en la medición automatizada de la implicación para flujos de trabajo de [[learning-analytics|analítica del aprendizaje]].([[icap-cognitive-engagement-llm-agents|Do, 2026]])

[[krukowski-llm-cognitive-engagement-online-communities-2026|Krukowski et al. (2026)]] extienden la misma cuestión de medición al aprendizaje informal: adaptaron las seis categorías de ICAP para foros de ciencia ciudadana y un subreddit de astronomía, donde los modelos de pesos abiertos solo con prompt se acercaron al acuerdo humano, la incertidumbre marcó los casos ambiguos y las trazas de razonamiento expusieron dónde se aplicaba el esquema de forma literal. El horizonte es más amplio que un foro de MOOC, mientras que la cautela coincide: la codificación automatizada necesita adjudicación y un relato documentado de dónde falla.

ICAP también puede describir la demanda cognitiva que un mensaje de retroalimentación pide a un estudiante ([[tian-coders-disagree-icap-feedback-2026|Tian et al. (2026)]]). Aplicado a la retroalimentación de escritura con IA, sin embargo, dos codificadores coincidieron solo en κ = 0,48, y 25 de 27 disputas cayeron en la frontera Activo–Constructivo sobre peticiones de añadir o explicar ejemplos. La rúbrica decidía esos casos por la formulación, mientras que el criterio de ICAP pregunta si el contenido solicitado se da o debe generarse.

### Guiar la facilitación del diálogo colaborativo

Como la implicación interactiva es el modo más alto de ICAP, el marco ayuda a localizar el valor de la facilitación con IA en la [[collaborative-learning|discusión colaborativa en línea]]. [[llm-facilitation-timing-online-discussions|La investigación sobre el momento de la facilitación con LLM]] muestra que *cuándo* interviene una IA en una discusión determina si apoya o interrumpe la cocreación interactiva de conocimiento: una advertencia informada por ICAP de que los [[agentic-ai|agentes de moderación autónomos]] necesitan una calibración hacia una contención parecida a la humana en lugar de una facilitación demasiado entusiasta.

### ICAP y el diseño de la analítica del aprendizaje

ICAP subyace a las críticas de las métricas superficiales de «implicación»: interactuar con un panel haciendo clic en filtros es una implicación *activa*, no *interactiva*. Los diseños eficaces de analítica del aprendizaje suscitan [[self-assessment|autoevaluación]] y diálogo bidireccional en lugar de limitarse a mostrar datos: una implicación extraída directamente del marco de Chi.([[interactive-learning-dashboards-engagement|Graf, 2026]])

### La transición Activo→Constructivo como paso clave

Aunque ICAP describe una jerarquía, el cambio más trascendental para el aprendizaje es el salto de los modos *Activo* a *Constructivo* (Chi y Boucher, 2023). La implicación activa (aplicar el conocimiento a escenarios parecidos pero no idénticos) prepara a quien aprende, pero es la implicación constructiva —generar explicaciones, resúmenes o artefactos nuevos— la que lo capacita para crear conocimiento nuevo. Aquí está el quid para la IA en la educación: una herramienta que mantiene a quien aprende en el modo Activo (p. ej., hacer clic en una práctica adaptativa) puede parecer productiva pero nunca lo empuja a la generación constructiva que produce una comprensión duradera. Las intervenciones colaborativas y centradas en la alfabetización que andamian deliberadamente el salto Activo→Constructivo tienden a mostrar las ganancias más fuertes.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])

La parte de «ganancias más fuertes» de esa afirmación es una inferencia a partir del marco y no una comparación que la revisión realizara. La revisión de nueve estudios que la sustenta (2015–2023) cuenta cuántas intervenciones *incluían* cada modo (9 pasivas, 5 activas, 7 constructivas, 8 interactivas), no informa de ningún tamaño de efecto por modo y señala que ningún estudio incluido se basó en un solo modo, así que nada en ella aísla el salto Activo→Constructivo ([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]). El ordenamiento es de Chi; lo que la revisión añade es que los profesionales combinan modos en lugar de elegir uno.

Un estudio de 24 semanas con 347 candidatos de IELTS en una plataforma de [[writing-education|escritura]] con IA generativa codificó 2.077 [[feedback|episodios de retroalimentación]]-revisión y encontró un umbral donde la jerarquía predice un gradiente. El modo pasivo fue el modal con un 48,68% y el interactivo el más raro con un 4,62%, pero los perfiles que contenían construcción generada por quien aprende crecieron 0,107 puntos de banda por semana frente a 0,02 en la referencia dominada por lo pasivo, mientras que el interactivo alto (0,152) y el activo-constructivo (0,131) eran estadísticamente indistinguibles (Δ = 0,021, p ajustada por Holm = 0,85). Por encima de lo constructivo el modo dejó de predecir el crecimiento: lo que separaba los perfiles era quién producía el argumento nuevo ([[zhang-genai-feedback-l2-writing-icap-2027|Zhang et al., 2027]]).

### ICAP como señal de andamiaje adaptativo en un STI

Los modos de ICAP pueden operacionalizarse como *estados objetivo* entre los que un [[intelligent-tutoring|tutor adaptativo]] elige para andamiar la implicación cognitiva a partir de un [[student-modeling|modelo del estudiante]] en evolución. En un STI de lógica, [[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi et al.]] eligieron dinámicamente entre un modo *Activo* de ejemplo resuelto «Guiado» y un modo *Constructivo* de ejemplo «Con errores». Al comparar el Seguimiento del Conocimiento Bayesiano (BKT) con el [[reinforcement-learning|Aprendizaje por Refuerzo]] Profundo (DRL) y una línea base no adaptativa con 113 estudiantes, ambas políticas adaptativas mejoraron el rendimiento en el postest, pero de forma diferenciada: el BKT dio las mayores ganancias a quienes tenían menos conocimiento previo (ayudándoles a ponerse al día), mientras que el DRL produjo las puntuaciones más altas en el postest entre quienes tenían más conocimiento previo. Es una demostración concreta de que *personalizar* eficazmente el modo ICAP de un tutor inteligente depende de modelar el conocimiento actual de quien aprende, y de que ningún modo ni método adaptativo único sirve para todo el estudiantado. Conecta la jerarquía de ICAP directamente con el diseño de [[adaptive-learning|aprendizaje adaptativo]] y de [[knowledge-tracing|seguimiento del conocimiento]].

### ICAP como modelo de estado cognitivo para generar agentes parecidos a los humanos

Más allá de seleccionar modos de tarea, ICAP se ha integrado directamente en el *modelo cognitivo* de un agente educativo generativo. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] construye un «perceptrón de profundidad cognitiva» basado en ICAP que mapea las entradas a una distribución de probabilidad sobre los cuatro niveles de ICAP, y lo fusiona con actualizaciones de estado de inspiración evolutiva y con la recuperación de [[cognitive-psychology|memoria]] mediante la [[item-response-theory|teoría de respuesta al ítem]] para simular la evolución cognitiva de un estudiante (incluidas transiciones como confusión → comprensión). Las ablaciones muestran que eliminar el módulo de percepción de ICAP colapsa la capacidad del agente de distinguir el aprendizaje superficial del profundo, evidencia de que la taxonomía ICAP puede servir como medida interna y de grano fino de la implicación cognitiva para [[simulating-students|simular estudiantes]], y no solo como una lente de evaluación externa.

### ICAP ancla la evaluación de la interacción reflexiva con IA generativa

El énfasis de ICAP en una implicación generativa y a nivel de proceso lo han adoptado [[assessment|marcos de evaluación]] que valoran *cómo* aprende el estudiantado con IA generativa. [[assessing-student-drive-framework-2025|El marco DRIVE]] alinea explícitamente su constructo central —la interacción reflexiva profunda con la salida de la IA generativa— con el tipo de implicación generativa que ICAP identifica como conducente a un aprendizaje más profundo, y lo usa para distinguir el consumo superficial del retrabajo reflexivo y esforzado del contenido generado por IA. Esto sitúa a ICAP como ancla teórica para diseñar y medir interacciones de aprendizaje significativas con [[generative-ai|IA generativa]] en lugar de limitarse a registrar su uso.

### ICAP como menú ordenado de opciones instruccionales

ICAP también puede ordenar la *instrucción* y no solo la actividad de aprendizaje. En un [[rct|ensayo aleatorizado]] de un semestre en un curso de [[cs-education|programación]] de primer año, se construyeron cuatro enfoques para enseñar a formular prompts de IA generativa orientados al aprendizaje en niveles ascendentes de ICAP: un recordatorio pasivo de dos frases, lecturas pasivas de escenarios con [[worked-examples|ejemplos resueltos]], selección activa de cada componente del prompt entre tres opciones, y selección y escritura constructivas con [[ai-feedback-quality|retroalimentación automatizada]]. Los 1.024 estudiantes asignados a ellos mostraron ganancias inmediatas en la calidad de los prompts que subían de forma monótona con el nivel diseñado, de 8 puntos porcentuales tras el recordatorio a 39, 45 y 51. El mismo orden se mantuvo en un postest de fin de semestre seis semanas después (6, 15, 17 y 24 puntos) ([[xiao-brief-instruction-prompting-skills-2026|Xiao et al., 2026]]). Las condiciones 3 y 4 no difirieron, así que el paso constructivo compró durabilidad y no una ganancia inmediata mayor.

Los autores son cuidadosos con la inferencia, y la cautela es la parte útil. Las condiciones también difirieron en duración, de una mediana de 0,89 a 36,92 minutos, y en cuánto del marco de seis componentes veía el estudiantado; controlar por tiempo en la tarea dejó las diferencias esencialmente intactas y el tiempo no predijo las ganancias diferidas, pero no se recogió ninguna comprobación directa de la manipulación. Las cuatro condiciones se leen por tanto mejor como opciones instruccionales completas con costes realistas (la elección a la que se enfrenta de verdad [[teacher-role|quien enseña]]) que como cuatro niveles aislados de una variable psicológica. Es una afirmación más estrecha que la hipótesis de ordenación de ICAP y una más utilizable.

## Implicaciones para la práctica

1. **Diseñe para los modos superiores.** Las herramientas de IA deberían pedir a quien aprende que genere, explique y dialogue —actividad constructiva e interactiva— en lugar de entregar contenido pasivo o actuar como máquinas de respuestas.([[multimodal-learning-genai|Varga-Atkins, 2026]])
2. **Implique a quien aprende en varios modos.** Una instrucción eficaz en [[ai-literacy|alfabetización en IA]] implica a quien aprende en múltiples niveles de ICAP —exposición pasiva, manipulación activa, generación constructiva y diálogo interactivo— y elige el modo que encaja con el objetivo de aprendizaje.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])
3. **Mida la implicación con honestidad.** ICAP da a investigadores y diseñadores un vocabulario común para distinguir la implicación cognitiva genuina de la mera actividad: un correctivo frente a una [[student-engagement|implicación del estudiantado]] superficial.([[icap-cognitive-engagement-llm-agents|Do, 2026]])
4. **Vigile la brecha de anotación entre humanos y LLM.** Si se usan sistemas automatizados para codificar la implicación, hay que tener en cuenta su déficit sistemático respecto a las personas entrenadas.([[icap-cognitive-engagement-llm-agents|Do, 2026]])

El diseño de la tarea, y no solo el de la herramienta, fija el techo. En 829 hilos codificados de 40 cursos [[higher-ed|universitarios]], los artefactos producidos allí donde el diálogo fue constructivo o interactivo obtuvieron valoraciones por pares de la calidad final ligeramente superiores ([[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang et al. (2026)]]).

## Concepciones erróneas

**«ICAP es una taxonomía para etiquetar actividades.»** Es una lente de diseño y evaluación con una pretensión de orden: la implicación pasiva, activa, constructiva e interactiva difieren en el aprendizaje que producen, de modo que «construir herramientas que susciten implicación constructiva e interactiva en lugar de consumo pasivo» es un objetivo de diseño y no un ejercicio de clasificación. Etiquetar una clase con un modo sin cambiar lo que hace el estudiantado no ha aplicado el marco.

**«El tiempo en la tarea o el volumen de interacción indexan el nivel de implicación.»** El volumen cuenta actividad, no modo. Desplazarse es activo y pasivo en sentidos distintos a la vez, y quien genera muchos clics puede seguir recibiendo en lugar de construyendo. El valor del marco es precisamente que distingue tipos de implicación que las métricas de actividad agrupan.

**«Un tutor de IA produce automáticamente implicación interactiva porque conversa.»** La conversación es el medio y no el modo. Un diálogo en el que el sistema aporta toda contribución sustantiva es pasivo para quien aprende aunque vista una interfaz interactiva, que es la misma confusión que la [[student-engagement|literatura sobre implicación]] documenta entre actividad conductual e inversión cognitiva.

**«Los modos superiores de ICAP son siempre mejores.»** Cuestan más, y el orden trata del aprendizaje por unidad del procesamiento pertinente y no de aquello a lo que una clase debería aspirar siempre. La fluidez de base puede requerir repetición activa antes de que sea posible el trabajo constructivo; el error es instalarse ahí, no pasar por ahí.
