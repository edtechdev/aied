---
title: Investigación sobre usabilidad
created: "2026-09-28T19:11:16-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
translation_of: concepts/usability-research
source_updated: "2026-12-21T22:54:42-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **La investigación sobre usabilidad** — el estudio empírico de cómo las personas usuarias interactúan con un sistema de software, y de su usabilidad, utilidad y experiencia de usuario (UX). Tomada de la interacción persona-ordenador (HCI), la investigación sobre usabilidad evalúa si una herramienta educativa de IA es usable, aprendible, eficiente y satisfactoria, las cualidades que determinan si el [[learners|estudiantado]] la adopta y se beneficia de ella de verdad. Es distinta de, pero complementaria a, la [[qualitative-research|indagación cualitativa]] sobre los fenómenos de aprendizaje y la [[quantitative-research|eficacia cuantitativa]]: la investigación sobre usabilidad se centra en la *interacción entre la persona y el sistema*, y no en los resultados de aprendizaje en sí.

## Preguntas para reflexionar

- ¿Recuerda alguna herramienta de software —educativa o no— que fuera pedagógicamente sólida o realmente potente, pero que dejó de usar porque era confusa o frustrante? Ese fallo es exactamente lo que la investigación sobre usabilidad intenta explicar antes de que cueste aprendizaje.
- Un supuesto habitual es que la eficacia educativa de una herramienta puede juzgarse por si mejoran las ganancias de aprendizaje. Pero una herramienta puede ser inusable y aun así parecer que «funciona» en un ensayo, o ser usable y no conseguir enseñar. ¿Por qué podría un estudio que muestra ganancias de aprendizaje pasar por alto que la herramienta es un fastidio de usar en la práctica?
- Antes de leer los métodos, ¿cómo averiguaría si un [[intelligent-tutoring|tutor de IA]] resulta confuso, frustrante o propenso a errores para el estudiantado? ¿Qué haría u observaría realmente, y qué se perdería el propio informe de satisfacción de una persona usuaria que una observación cuidadosa sí captaría?
- El pensamiento en voz alta es un método central: las personas usuarias verbalizan sus pensamientos mientras trabajan, exponiendo confusiones y modelos mentales en tiempo real. Si usted fuera una persona que aprende usando una herramienta de IA, ¿qué podría articular sobre su confusión que una simple encuesta de «¿te gustó?» nunca capturaría?
- La satisfacción [[self-report-measures|autoinformada]] puede divergir del rendimiento objetivo: la gente puede decir que adora una herramienta que en secreto la frena, o infravalorar una que de verdad ayuda. ¿Dónde ha visto esa brecha entre lo que la gente dice y lo que muestra su conducta?
- La investigación sobre usabilidad le dice si una herramienta es usable, no si enseña. Si está evaluando una herramienta de aprendizaje con IA, ¿cómo combinaría la evidencia de usabilidad con la evidencia de aprendizaje, y qué podría seguir sin lograr una herramienta que supere ambas?

## Introducción

La investigación sobre usabilidad y UX responde a preguntas como: ¿puede el estudiantado averiguar cómo usar este tutor de IA? ¿La herramienta de IA es confusa, frustrante o propensa a errores? ¿Encaja en el flujo de trabajo del [[teacher-role|profesorado]] o del estudiantado? Estas preguntas son un requisito previo para —y a veces la causa oculta de— las [[learning-gains|ganancias de aprendizaje]] (o su ausencia) medidas en los estudios de eficacia. Una herramienta de IA pedagógicamente sólida pero inusable fracasará en la práctica; la evidencia de usabilidad explica por qué.

## Métodos centrales

- **Protocolos de pensamiento en voz alta.** Las personas usuarias verbalizan sus pensamientos mientras realizan tareas, revelando comprensión, confusión y modelos mentales en tiempo real. [[code-anchor-multi-view-visualization|Un estudio de visualizaciones de código con múltiples vistas]] y [[learn-framework-responsible-genai-pbl-2026|el marco LEARN]] usan el pensamiento en voz alta para entender cómo el estudiantado da sentido a las herramientas asistidas por IA; [[feedback-futures-genai|el futuro de la retroalimentación]] examina cómo procesa el estudiantado la [[feedback|retroalimentación]] generada por IA.
- **Estudios con usuarios.** Las evaluaciones estructuradas basadas en tareas miden la eficiencia, las tasas de error, la satisfacción y la finalización. [[rhaimi-productivemath-2025|ProductiveMath]] evalúa la usabilidad de una aplicación de [[generative-ai|IA generativa]] para apoyar la enseñanza por [[productive-failure|fallo productivo]]; [[supplynet-visual-exploratory-learning|SupplyNet]] realiza un estudio con usuarios de una herramienta de aprendizaje exploratorio visual; [[llm-chatbots-cs-multiple-choice|los chatbots LLM para preguntas de elección múltiple de informática]] evalúan la calidad de la interacción.
- **Entrevistas y observación.** Las entrevistas cualitativas de usabilidad y la observación capturan la experiencia, las preferencias y los puntos de dolor de las personas usuarias. [[icub-humanoid-storytelling-llm-hri-2025|Un estudio de usabilidad de un robot humanoide narrador]] usa una evaluación estructurada para preguntar si [[parents-and-families|las familias]] dejarían que el [[educational-robotics|robot]] interactuara con un niño; [[genai-architectural-design-studios|la IA en los talleres de diseño]] observa y entrevista al estudiantado que usa IA en trabajo de diseño auténtico.
- **Evaluación sistemática de la usabilidad.** La evaluación heurística, el recorrido cognitivo y las medidas de UX basadas en cuestionarios (por ejemplo, SUS) evalúan la usabilidad de forma sistemática frente a criterios establecidos.

## Cómo aparece la investigación sobre usabilidad en la literatura

Un chatbot de práctica de traducción ofreció pistas y retroalimentación válidas en casi todas las interacciones, pero las señales de usabilidad no se tradujeron en ganancias de competencia. [[woollaston-tammy-usability-effectiveness-translation-practice-2026|Woollaston et al. (2026)]] siguieron un despliegue voluntario de TAMMY con estudiantes japoneses de secundaria que aprenden inglés, combinando análisis de registros de chat, un cuestionario de aceptación tecnológica y puntuaciones de pruebas escolares antes y después. El estudiantado calificó el bot como amigable y fácil de usar; los grupos de uso alto y bajo mejoraron en cantidades similares. Las respuestas lentas, los errores y la pérdida del historial de chat fueron las principales peticiones de mejora. El estudio usó grupos de uso en lugar de asignación aleatoria.

- **Evaluación de herramientas de aprendizaje con IA.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] y [[anvil-ai-educational-animations|las animaciones educativas]] se evalúan en cuanto a usabilidad y UX.
- **Interacción persona-robot y [[conversational-ai|IA conversacional]].** [[icub-humanoid-storytelling-llm-hri-2025|El estudio del humanoide narrador]] es un estudio de usabilidad explícito de la interacción impulsada por [[llm|LLM]]; [[conversational-ai-agents-umbrella-review-2026|una revisión paraguas de agentes de IA conversacional]] identifica la usabilidad y la calidad de la interacción como un tema recurrente.
- **Diseño y refinamiento.** Los hallazgos de usabilidad alimentan el diseño iterativo (véase el [[design-thinking|pensamiento de diseño]] y el [[learning-design|diseño del aprendizaje]]), mejorando las herramientas antes o junto a las pruebas de eficacia.
- **Los atributos de usabilidad como diagnóstico de un fallo de diseño.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] redirige los cinco atributos de Nielsen —aprendibilidad, eficiencia, memorabilidad, error y satisfacción— hacia los agentes educativos de IA. Su argumento es que una carencia en cualquiera de ellos es un fallo de aprendizaje incorporado al artefacto, y no un mal uso de este por parte del estudiantado. La tipología es conceptual y no ofrece medidas.
- **Un instrumento en distintos contextos, y el techo que lo limita.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al. (2026)]] mantuvieron constantes el dominio, la tarea y el instrumento mientras variaba el nivel educativo, de modo que las valoraciones de 144 estudiantes sobre 893 respuestas de retroalimentación y 237 informes comparan contextos y no disciplinas, y solo la exactitud percibida difirió entre niveles. El estudio también nombra el límite de este tipo de evaluación por personas usuarias: entre el 72,2 y el 86,4 por ciento del estudiantado promedió al menos 4 de 5, y los autores afirman que sus diferencias no significativas no establecen equivalencia porque no se fijó de antemano ningún margen.
- **El diseño de los evaluadores, informado como parte del hallazgo.** [[bespoke-industry-personalized-lecture-videos-2026|Puech et al. (2026)]] hicieron que 25 expertos emparejados por dominio juzgaran 92 clases regeneradas frente a una [[rubrics|rúbrica]] anclada en «la calidad de una clase de [[online-teaching-and-learning|MOOC]] estándar», asignando cada vídeo a un único revisor (k = 1) para repartir el panel entre una mayor parte del conjunto de clases en lugar de recoger valoraciones repetidas. El compromiso se modela en lugar de ocultarse: un modelo de intercepto aleatorio atribuye alrededor del 35 por ciento de la varianza residual a quien revisa (ICC = 0,35) y los intervalos se agrupan por revisor, que es como un panel de expertos puede informar «el 87 por ciento en el umbral o por encima» con un rango honesto.

## Relación con otras familias de investigación

La investigación sobre usabilidad comparte métodos de recogida de datos con la [[qualitative-research|investigación cualitativa]] (entrevistas, observación, pensamiento en voz alta), pero difiere en su *objetivo*: la investigación cualitativa interpreta el significado y la experiencia para construir comprensión y teoría, mientras que la investigación sobre usabilidad evalúa un artefacto frente a criterios de usabilidad y UX. También se solapa con la [[ai-ed-evaluation|evaluación de la IA en la educación]] (valorar si un sistema funciona) y con la [[educational-measurement|medición]] (cuantificar constructos de usabilidad). La usabilidad se trata como una línea metodológica distinta pero conectada, relevante para la [[human-ai-collaboration|colaboración persona-IA]], la [[student-experience|experiencia del estudiantado]] y el diseño de herramientas de aprendizaje con IA eficaces. Véase [[research-methods-aied|los métodos de investigación en educación con IA]] para saber cómo encaja en el panorama metodológico más amplio.

## Fortalezas y limitaciones

- **Fortalezas:** identifica directamente las barreras de usabilidad que bloquean la adopción y el aprendizaje; produce orientaciones de diseño accionables; complementa la investigación de eficacia y la cualitativa al explicar *por qué* una herramienta funciona o falla en su uso; es relativamente rápida y barata en comparación con los experimentos grandes.
- **Limitaciones:** los hallazgos de usabilidad no establecen efectos de aprendizaje (una herramienta usable puede aun así no enseñar); las muestras pequeñas y los contextos específicos de tarea limitan la generalizabilidad; la satisfacción autoinformada puede divergir del rendimiento objetivo; y existe dependencia del personal investigador y del diseño de la tarea.

## Implicaciones para la práctica

Quienes diseñan instrucción pueden realizar una breve sesión de pensamiento en voz alta con personas usuarias reales mientras el concepto sigue abierto. Un hallazgo que llega cuando las decisiones ya están cerradas suele acabar en un parche apresurado o en el abandono.

El profesorado puede juzgar una herramienta por la evidencia de aprendizaje y no por las valoraciones de aprobación. Una puntuación alta en una encuesta de usabilidad y los comentarios cálidos del estudiantado describen la interacción, y ninguno muestra que la comprensión haya cambiado.

Quienes acompañan el desarrollo docente pueden leer el abandono como una retroalimentación sobre la interfaz y no como un problema de motivación, porque una herramienta que nadie abre no puede producir ningún efecto medido. Un estudiante que abandona tras un coste evitable le está diciendo a quien diseñó algo que la encuesta no captó.

El personal investigador puede fijar el margen de equivalencia antes de realizar una comparación, porque las diferencias no significativas entre contextos no establecen que los contextos fueran equivalentes. Informar la varianza a nivel de evaluador junto con el acuerdo agregado mantiene honesta la cifra de un panel de expertos.

Quienes coordinan evaluaciones pueden mantener las medidas de usabilidad y de aprendizaje en el mismo estudio e informar ambas, ya que la evidencia de usabilidad explica por qué un efecto apareció o no.

## Concepciones erróneas

**«Un sistema usable es un buen sistema educativo.»** La investigación sobre usabilidad aborda la interacción entre la persona y el sistema, no los resultados de aprendizaje, y ambas cosas se separan en las dos direcciones: una herramienta pedagógicamente potente puede abandonarse por ser frustrante, y una herramienta sin fricción puede no enseñar nada. La facilidad es una precondición para el uso, no la prueba de que el uso mereciera la pena.

**«La usabilidad es una actividad de acabado al final del desarrollo.»** Es una familia de métodos con técnicas centrales —observación, análisis de tareas, pensamiento en voz alta, revisión heurística— que dan forma al diseño en lugar de terminarlo. Descubrir la fricción cuando la [[pedagogy|pedagogía]] ya está fijada tiende a producir o un rediseño de la interfaz en torno al problema o el abandono de la herramienta.

**«El estudiantado que abandona una herramienta carecía de motivación.»** El abandono suele ser la lectura correcta que hace la persona usuaria de un coste de interacción que quien diseñó nunca midió. Como una herramienta que nadie usa no puede tener efecto, la tasa de abandono es un resultado educativo por derecho propio.

**«Probar la usabilidad es lo mismo que medir el aprendizaje.»** Responden a preguntas distintas y ninguna sustituye a la otra; el modo de fallo es tratar cualquiera de las dos como suficiente para adoptar la herramienta.
