---
title: Tecnologías
created: "2026-09-28T20:12:29-04:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
translation_of: concepts/ai-technologies
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Tecnologías** — los modelos, las arquitecturas y los métodos que impulsan los sistemas de IA educativa, y el concepto paraguas de la capa técnica. Donde [[pedagogy|pedagogía]] y [[learning-theories|teorías del aprendizaje]] se ocupan de *cómo ocurren la enseñanza y el aprendizaje*, y la [[ai-ed-evaluation|evaluación de la IA educativa]] se ocupa de *si la IA funciona*, la vertiente *técnica* abarca: los sistemas de IA ([[llm|grandes modelos de lenguaje]], [[generative-ai|IA generativa]], [[multimodal|modelos multimodales]], [[educational-robotics|robots]]) y las técnicas empleadas para construirlos, controlarlos y desplegarlos ([[prompt-engineering|ingeniería de prompts]], [[rag|generación aumentada por recuperación]], [[reinforcement-learning|aprendizaje por refuerzo]], [[educational-nlp|PLN educativa]], [[knowledge-graph|grafos de conocimiento]], [[agentic-ai|orquestación agéntica]]).

## Preguntas para reflexionar

- Enseñar bien no exige construir un LLM, pero las decisiones sobre el modelo y la recuperación que hay bajo una herramienta de IA siguen decidiendo lo que esta puede hacer en su aula. ¿De qué manera la tecnología subyacente de una herramienta de IA podría cambiar en silencio cómo aprende su estudiantado, aunque nunca vea el código?
- Un supuesto habitual es que el modelo lo es todo, pero técnicas como la generación aumentada por recuperación (RAG) y la ingeniería de prompts existen precisamente para controlar y fundamentar la salida de un LLM. Antes de seguir leyendo: cuando le pide a una IA que «sea más precisa» o que «use esta fuente», ¿qué cree que ocurre en realidad por debajo?
- La RAG se describe como una técnica central para reducir las alucinaciones y mejorar la seguridad. ¿Por qué cree que recuperar conocimiento relevante para «fundamentar» la respuesta de una IA importaría más en educación que, por ejemplo, en un chat informal, y qué podría salir mal si esa fundamentación falla?
- Las decisiones técnicas encarnan supuestos pedagógicos: un tutor construido con prompts socráticos razona con [[learners|quien aprende]], mientras que un modelo que genera respuestas puede limitarse a entregar soluciones. ¿Recuerda alguna herramienta de IA que pareciera «asumir» una filosofía de enseñanza concreta? ¿Coincidía con cómo quería enseñar o aprender?
- Más allá de la precisión bruta, los sistemas de IA deberían evaluarse por su fiabilidad, su pedagogía y su equidad. ¿Qué métrica de titular sospecha que la mayoría de la gente (incluido mucho profesorado) usa por defecto para juzgar si una herramienta de IA «funciona», y por qué esa métrica podría ocultar más de lo que revela?
- Se describe la IA agéntica como un desplazamiento de la IA «de herramienta que responde a prompts a colaboradora proactiva». ¿Cómo podría un sistema que inicia y orquesta flujos de trabajo de varios pasos por su cuenta cambiar aquello de lo que usted, como docente o como persona que aprende, es responsable? ¿Y quién le rinde cuentas?

## Introducción

[[ai-education|La IA en la educación]] funciona sobre una pila técnica concreta, y entenderla importa al [[teacher-role|profesorado]] y al personal investigador incluso cuando no construyen sistemas por sí mismos, porque las decisiones técnicas moldean lo que la IA puede y no puede hacer en el aula, los riesgos que conlleva y cómo evaluarla. La capa técnica abarca los sistemas de IA, las técnicas que los adaptan y controlan, y cómo se conecta la capa técnica con la pedagogía, la evaluación y la medición.

**Qué abarca el término.** La inteligencia artificial designa a la vez un campo y una clase de sistemas: software que realiza tareas asociadas a la cognición humana —clasificar, predecir, generar, decidir— aprendiendo patrones estadísticos de los datos en lugar de seguir reglas escritas para cada caso. Los términos se anidan, y ese anidamiento es lo que necesita quien ejerce la práctica. La inteligencia artificial es el paraguas; el [[machine-learning|aprendizaje automático]] es el subconjunto que mejora a partir de datos; el aprendizaje profundo es aprendizaje automático construido sobre redes neuronales de muchas capas; la [[generative-ai|IA generativa]] es el subconjunto que produce texto, imágenes, audio o código; y los [[llm|grandes modelos de lenguaje (LLM)]] son los miembros productores de texto de ese subconjunto. Una afirmación sobre la «IA» en un aula casi siempre se refiere a una herramienta respaldada por un LLM, mientras que la inteligencia artificial general (AGI) —sistemas que igualarían o superarían el desempeño humano en todos los dominios— describe una hipótesis que la investigación educativa actual no pone a prueba.

## Sistemas de IA en la educación

- **Grandes modelos de lenguaje (LLM).** La columna vertebral computacional de la mayor parte de la [[ai-education|IAED]] moderna: los [[llm|LLM]] generan texto similar al humano para tutoría, evaluación y generación de contenido, y son la tecnología más citada del campo. El [[llm-training-and-fine-tuning|entrenamiento pedagógico]] adapta los LLM generales al uso educativo.
- **IA generativa.** La categoría más amplia de sistemas que producen texto, código, imágenes y otros contenidos: la [[generative-ai|IA generativa]] (impulsada principalmente por LLM) es la tecnología detrás de la ola actual de investigación en [[ai-education|IAED]]. Véanse también los [[multimodal|modelos multimodales]] (texto, imagen, audio) y la [[simulation|simulación]].
- **Robots y sistemas corporeizados.** La [[educational-robotics|robótica educativa]] añade una presencia [[embodied-learning|corporeizada]] y a menudo [[community-of-inquiry|social]]: kits programables para el [[computational-thinking|pensamiento computacional]] y robots humanoides o sociales para tutoría, [[storytelling-in-education|narración]] y juego de roles. La robótica es una vertiente técnica distinta que se solapa con la [[agentic-ai|IA agéntica]] y el diseño con [[human-in-the-loop-ai|human-in-the-loop]].
- **Entornos simulados y laboratorios remotos.** Las [[simulation|simulaciones]] y los [[virtual-and-augmented-reality|entornos inmersivos]] ofrecen una práctica que de otro modo sería costosa, insegura o no estaría disponible; los [[virtual-labs|laboratorios virtuales y remotos]] son el caso del laboratorio, donde el software debe reproducir tanto el aparato como el razonamiento que el aparato pretende enseñar.
- **Sistemas basados en conocimiento.** Los [[knowledge-graph|grafos de conocimiento]] y la [[educational-nlp|PLN educativa]] representan y procesan conocimiento de dominio, cada vez más combinados con LLM para una tutoría fundamentada y explicable.

Una taxonomía basada en funciones llega más lejos en el [[educational-development|desarrollo profesional docente]] que una lista de arquitecturas de modelos. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf y Massey (2025)]] organizaron un taller de un día para nueve docentes de [[secondary-education|secundaria]] en torno a seis familias de aplicaciones de IA —clasificación, reconocimiento, memoria, toma de decisiones, optimización y predicción—, cada una emparejada con una aplicación que el profesorado ya utilizaba, desde el filtrado de spam hasta la puntuación crediticia. Los docentes llegaron divididos sobre si la IA era una amenaza: el 40% lo pensaba y el 40% estaba indeciso; todos los participantes informaron haber aprendido algo nuevo. La unidad organizadora es lo que hace el sistema, algo que un docente puede reconocer en una herramienta de aula sin saber cómo se entrenó.

## Técnicas y métodos

- **Ingeniería de prompts.** La [[prompt-engineering|ingeniería de prompts]] es la forma en que el profesorado y el personal desarrollador dan forma a la salida de los LLM: el mecanismo principal mediante el cual se ponen en acto la delegación cognitiva y el control en las interacciones con LLM.
- **Generación aumentada por recuperación (RAG).** La [[rag|RAG]] fundamenta la salida del LLM en conocimiento recuperado, lo que reduce las alucinaciones y mejora la precisión: una técnica central para un despliegue educativo [[pedagogical-safety|seguro]].
- **Aprendizaje por refuerzo.** El [[reinforcement-learning|aprendizaje por refuerzo]] entrena agentes para optimizar su comportamiento a lo largo del tiempo; se usa en [[adaptive-learning|sistemas adaptativos]] y en el [[game-based-learning|aprendizaje basado en juegos]].
- **Orquestación agéntica.** Los sistemas de [[agentic-ai|IA agéntica]] planifican y ejecutan flujos de trabajo de varios pasos, a menudo orquestando varios agentes especializados (véanse los [[agentic-ai|sistemas multiagente]]), y están reconfigurando la IA de herramienta que responde a prompts en colaboradora proactiva.
- **La pila de agentes educativos va por detrás de la frontera.** [[agentic-ai-education-scoping-review|Wang et al. (2026)]] mapearon 474 estudios y encontraron que los modelos de la serie GPT y LangChain dominaban, mientras que la orquestación de herramientas gobernada, la memoria persistente y la planificación a largo plazo estaban en gran medida ausentes, y solo 138 de 474 (29%) se apoyaban en teoría educativa.
- **Entrenamiento y adaptación de modelos.** El [[llm-training-and-fine-tuning|entrenamiento y ajuste fino de LLM para la pedagogía]], la [[educational-llm-alignment|alineación educativa]] y la [[cstutorbench-slm-tutors|adaptación de modelos de lenguaje pequeños]] hacen que los modelos generales sean específicos para la educación, aunque la evidencia sitúa la [[rag|recuperación]] y la [[prompt-engineering|ingeniería de prompts]] por delante del entrenamiento en el orden de decisión, ya que un prompt bien fundamentado es más barato que un modelo adaptado.

## Cómo se conecta la capa técnica con el campo

La vertiente técnica es inseparable de los demás temas del campo:

- **Pedagogía:** las decisiones técnicas encarnan supuestos pedagógicos: un [[intelligent-tutoring|tutor]] construido con [[socratic-method|prompts socráticos]] razona con quien aprende, mientras que un modelo que genera respuestas puede limitarse a ofrecerlas directamente (véanse las [[pedagogy|pedagogías y estrategias de enseñanza]]).
- **Evaluación y medición:** la [[ai-ed-evaluation|evaluación de la IA educativa]] y los [[benchmark|puntos de referencia]] determinan si los sistemas de IA funcionan de verdad; la [[assessment|evaluación]] y la [[automated-assessment|evaluación automatizada]] usan la pila técnica para calificar y generar.
- **Uso responsable:** las técnicas son centrales para [[reducing-ai-misuse|reducir el mal uso de la IA]]: la fundamentación mediante [[rag|RAG]], las [[guardrails|barreras de seguridad]], el [[scaffolding|andamiaje]] de la [[prompt-engineering|ingeniería de prompts]] y la [[human-in-the-loop-ai|supervisión humana]] determinan si la IA apoya o socava el aprendizaje ([[cognitive-offloading|delegación cognitiva]], [[hallucination-risk|riesgo de alucinación]]).

**La atención investigadora se concentra en una franja estrecha del ecosistema de herramientas.** Al mapear 85 herramientas de IA frente a la literatura de STEM e ingeniería, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky et al. (2026)]] encontraron solo 36 visibles en la investigación y que la [[conversational-ai|IA conversacional]] y los LLM concentraban el 73,7% de 927 conexiones artículo–herramienta, con 23 publicaciones en un contexto de laboratorio consolidado.

## Implicaciones para la práctica

- **La alfabetización técnica sostiene el uso crítico:** entender los modelos y las técnicas subyacentes ayuda al profesorado y a quienes aprenden a usar bien la IA y a evaluarla críticamente (véase [[ai-literacy|alfabetización en IA]]).
- **Elija la tecnología por su intención pedagógica:** el sistema de IA y la técnica deben seguir a la [[pedagogy|estrategia de enseñanza]], y no al revés.
- **Evalúe la capa técnica:** la [[ai-ed-evaluation|evaluación de la IA educativa]] y la investigación con [[benchmark|puntos de referencia]] valoran los sistemas de IA por su fiabilidad, su pedagogía y su [[equity-in-ai-education|equidad]], no solo por su precisión de titular.
- **Los robots y los agentes forman parte de la pila:** los sistemas [[educational-robotics|corporeizados]] y [[agentic-ai|agénticos]] amplían el repertorio técnico más allá del texto, y traen consigo sus propias consideraciones de diseño y seguridad.

## Concepciones erróneas

**«El modelo lo es todo.»** Técnicas como la generación aumentada por recuperación y la ingeniería de prompts existen precisamente para controlar y fundamentar la salida de un LLM, y la arquitectura que rodea al modelo a menudo determina si es utilizable en un aula. Dos sistemas sobre el mismo modelo pueden diferir por completo en fiabilidad por lo que los rodea.

**«La madurez técnica del campo está establecida.»** El mapa es delgado donde importa: en **474 estudios**, los modelos de la serie GPT y LangChain eran dominantes mientras que **la orquestación gobernada de herramientas, la memoria persistente y la planificación de horizonte largo estaban en gran medida ausentes**, y solo **138 de 474 (29%)** se apoyaban en teoría educativa. La pila que se usa es mucho más estrecha que la pila que el campo necesita.

**«Las decisiones técnicas son cosa de quien desarrolla la tecnología y no de quien educa.»** Se puede ser un educador excelente sin saber construir un LLM y aun así las decisiones técnicas moldean lo que la IA puede y no puede hacer en su aula. Que un sistema fundamente sus respuestas en el material del curso es una decisión con consecuencias pedagógicas que alguien tiene que tomar.

**«Un modelo más capaz resolverá las lagunas del campo.»** La orquestación, la memoria y la planificación de horizonte largo son problemas arquitectónicos y no de capacidad: la ausencia documentada es de sistemas que gobiernan su propio uso de herramientas a lo largo del tiempo, algo que un modelo mejor no aporta por sí solo.
