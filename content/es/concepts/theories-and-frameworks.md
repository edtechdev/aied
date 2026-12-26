---
title: "Teorías y marcos"
created: "2026-09-28T18:22:10-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
translation_of: concepts/theories-and-frameworks
source_updated: "2026-12-24T07:35:56-05:00"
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
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Teorías y marcos** — el inventario de trabajo de las estructuras explicativas y organizativas que la investigación sobre IA en educación usa de verdad. Las teorías explican por qué ocurre el aprendizaje ([[learning-theories|teorías del aprendizaje]], [[self-determination-theory|teoría de la autodeterminación]], [[sociocultural-learning|aprendizaje sociocultural]], [[activity-theory-aied|teoría de la actividad]]); los marcos organizan las decisiones de diseño, enseñanza y adopción ([[tpack|conocimiento tecnológico, pedagógico]], [[samr-model|SAMR]], [[technology-acceptance-model|modelos de adopción tecnológica]], [[icap-framework|ICAP]], [[universal-design-for-learning|diseño universal para el aprendizaje]]); los modelos hacen que las afirmaciones sobre el aprendizaje sean comprobables y computables ([[item-response-theory|teoría de respuesta al ítem]], [[assessment-validity|validez de la evaluación]], [[knowledge-tracing|seguimiento del conocimiento]]). Use el inventario para encontrar la lente en la que se apoya un estudio, o para elegir una para su propio trabajo.

## Preguntas para reflexionar

- Una teoría predice qué ocurre cuando algo cambia; un marco le dice a qué prestar atención. Cuando un estudio informa de una ganancia bajo el estandarte de un marco pero no formula ninguna predicción que podría haber fallado, ¿qué se ha aprendido en realidad?
- [[tpack|TPACK]], [[samr-model|SAMR]], el [[universal-design-for-learning|DUA]], los [[technology-acceptance-model|modelos de adopción]] e [[icap-framework|ICAP]] son todos anteriores a los [[llm|grandes modelos de lenguaje]]. ¿Qué partes de ellos siguen sosteniéndose cuando la herramienta puede escribir, explicar y adaptarse por sí sola, y cómo lo determinaría?
- Varias de las teorías catalogadas más abajo se acuñaron para la IA en los últimos años. ¿Qué haría falta para que una de ellas fuera errónea, y alguien ha intentado demostrarlo?
- La adopción se informa a menudo como un avance por etapas. Si un colega informa de que su curso pasó este año «de la sustitución a la redefinición», ¿qué evidencia independiente pediría antes de creerlo?
- Gran parte de este campo aplica teoría prestada en lugar de ponerla a prueba. Elija un hallazgo en el que se apoye: ¿podría reformularse como una prueba de [[self-determination-theory|una teoría]], y qué medición requeriría eso?

## Introducción

Todo tutor de IA, [[feedback|sistema de retroalimentación]] y panel de datos incorpora supuestos sobre cómo aprenden las personas, los enuncien o no quienes los diseñan. El inventario reúne las teorías, marcos y modelos de los que proceden esos supuestos, ordenados de forma aproximada según cuánto se apoya en ellos la literatura de investigación actual, y dice brevemente para qué sirve cada uno. Las distinciones entre las tres etiquetas son reales pero menores, y se resumen hacia el final en lugar de tratarse como el tema. Lo que importa en la práctica es en qué lente se apoya una afirmación y si esa lente puede sostenerla.

## Teorías del aprendizaje que aplica la literatura

Estas explican mecanismos: nombran las piezas que hacen el trabajo y predicen qué sigue cuando esas piezas cambian. En la literatura sobre IA se toman en su mayoría prestadas de la psicología y las [[learning-sciences|ciencias del aprendizaje]], y se usan como marcos interpretativos en torno a una herramienta nueva.

- **[[learning-theories|Teorías del aprendizaje (paraguas)]]** — la familia en su conjunto, incluidos los polos clásicos del [[behaviorism|conductismo]] y el [[constructivist|constructivismo]] y la brecha de «constructivismo de nombre, conductismo de hecho» que reaparece en las implementaciones con IA. El conectivismo y la [[cognitive-load-theory|teoría de la carga cognitiva]] se cubren aquí también.
- **[[constructivist|Constructivismo]]** — el aprendizaje como construcción activa de conocimiento. Sustenta el [[project-based-learning|trabajo por proyectos]], la [[intelligent-tutoring|tutoría con IA]] basada en el diálogo y la crítica de que los sistemas de ejercicios y retroalimentación violan su propia pedagogía declarada.
- **[[sociocultural-learning|Teoría sociocultural]]** — el aprendizaje como mediado por herramientas e interacción social, que es por lo que la IA se teoriza como artefacto mediador y no como mera ayuda.
- **[[mindset|Mentalidad]] y [[belonging|pertenencia]]** — dos creencias sobre uno mismo que explican la persistencia: si la capacidad se considera desarrollable y si el estudiante cuenta como miembro del grupo cuyo conocimiento se ofrece. Ninguna de las dos es una propiedad de una herramienta, así que ambas se aplican sea cual sea la tecnología utilizada.
- **[[activity-theory-aied|Teoría de la actividad]]** — toma todo el sistema de actividad, contradicciones incluidas, como unidad de análisis. Común en los estudios sobre IA dirigidos al profesorado, donde el hallazgo interesante suele ser la tensión entre herramientas, reglas y comunidad.
- **[[situated-learning|Aprendizaje situado]]** y **[[embodied-learning|Aprendizaje encarnado]]** — el aprendizaje como ligado al contexto y al cuerpo, el contrapeso a tratar la IA como un medio puramente lingüístico.
- **[[distributed-cognition|Cognición distribuida]]** — el pensamiento repartido entre personas y artefactos, que enmarca la asistencia de la IA como una redistribución del trabajo cognitivo y no como una sustitución.
- **[[community-of-inquiry|Comunidad de indagación]]** — las presencias social, cognitiva y docente que hacen funcionar una experiencia en línea; una teoría de la experiencia y a la vez un marco de diseño.
- **[[self-determination-theory|Teoría de la autodeterminación]]** — autonomía, competencia y relación como precondiciones motivacionales. Suele ser la explicación que se ofrece cuando el uso de IA eleva la implicación sin elevar el aprendizaje.
- **[[cognitive-psychology|Cognitivismo]]** — procesamiento de información, memoria de trabajo y la divergencia entre la sensación de aprender y el aprendizaje real.
- **Teoría de la percepción social (calidez y competencia)** — importada de la cognición social y de la investigación en robots de servicio, enmarca cómo juzga quien usa un [[agentic-ai|agente de IA]] su credibilidad: la competencia percibida predijo directamente la credibilidad de la retroalimentación de ChatGPT, mientras que la calidez operó solo a través de la [[empathy|empatía]] similar a la humana (SEM, 230 estudiantes; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López et al. (2026)]]).
- **Se propuso una cuarta categoría de posibilidades, sin ponerla a prueba.** Al codificar 24 estudios con un esquema de posibilidades de tres partes, quienes revisaron encontraron que la implicación, la seguridad y la autoeficacia no encajaban en las categorías tecnológica, [[pedagogy|pedagógica]] o social, y propusieron posibilidades emocionales fundamentadas en el determinismo recíproco de Bandura ([[genai-chatbots-language-learning-affordances-review-2026|Lopez y Arabadzhy (2026)]]).

## Modelos de quien aprende y del proceso de aprendizaje

- **[[self-regulated-learning|Aprendizaje autorregulado]]** — planificar, supervisar y evaluar el propio aprendizaje. El constructo de referencia para preguntar si el apoyo de la IA llega a las fases que importan o solo a la ejecución.
- **[[metacognition|Metacognición]]** — pensar sobre el propio pensamiento, y el constructo que más se nombra cuando se acusa a la IA de pensar en lugar del estudiantado.
- **[[motivation|Motivación]]** — por qué se implican [[learners|quienes aprenden]], y el constructo que separa la implicación del aprendizaje en los estudios sobre IA.
- **[[self-efficacy|Autoeficacia]]** — la creencia en la propia capacidad, distinta de la competencia, y un mediador frecuente entre el uso de IA y los resultados.
- **[[agency|Agencia]]** — quién dirige el trabajo: el constructo que hay detrás de la tensión entre control y autonomía del campo, y detrás del mecanismo de agencia delegada de la teoría más reciente.
- **[[desirable-difficulties|Dificultades deseables]]**, la **[[retrieval-spacing-interleaving|recuperación, el espaciado y la intercalación]]** y el **[[refutation-text|texto de refutación]]** — hallazgos que hacen pedagógicamente valiosa la fricción, aplicados a las decisiones sobre cuánto debe hacer una IA.
- **[[transfer-of-learning|Transferencia del aprendizaje]]** — si la capacidad persiste cuando se retira el apoyo, lo que la teoría reciente trata como el criterio que separa el aprendizaje de la asistencia, y no como un resultado entre varios.

## Marcos de enseñanza, integración y adopción

- **[[tpack|TPACK]]** — el conocimiento docente que combina tecnología, pedagogía y contenido; el marco por defecto de los estudios sobre IA dirigidos al profesorado.
- **[[bloom-taxonomy|Taxonomía de Bloom]]** — el vocabulario compartido para la demanda cognitiva de las tareas, usado tanto para codificar ítems como para secuenciarlos; en la IA en educación se ha convertido tanto en un problema de medición como de diseño.
- **[[technology-acceptance-model|Modelos de adopción]]** — la intención como función de la utilidad percibida y la facilidad de uso. Se usan tanto que la dependencia del campo de la intención y no del comportamiento es una crítica constante. La [[theory-of-planned-behavior|teoría de la conducta planificada]] es la otra mitad de esa familia: conserva la expectativa social que los modelos de adopción descartan y explica las brechas entre intención y conducta que la utilidad percibida por sí sola no puede.
- **Modelo de confirmación de expectativas (ECM)** — la satisfacción como la confirmación de expectativas previas, con la continuidad y no la adopción inicial como resultado. En un piloto de un semestre en un curso de métodos sociológicos con 24 [[undergraduate-education|estudiantes de grado]], el 87% calificó a Copilot como bueno o excelente y el 91% lo recomendaría, pero solo el 57% pensaba seguir usándolo ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). La brecha es justamente el punto del modelo: una persona usuaria satisfecha puede aun así no volver, así que la satisfacción y la continuidad requieren medidas separadas.
- **[[icap-framework|ICAP]]** — clasifica la implicación como pasiva, activa, constructiva o interactiva; útil para preguntar qué modo permite de verdad una [[student-ai-interaction|interacción con IA]].
- **[[samr-model|SAMR]]** — de la sustitución a la redefinición. Popular como relato de madurez, débil como instrumento de medición.
- **[[universal-design-for-learning|Diseño universal para el aprendizaje]]**, el **[[inclusive-learning|aprendizaje inclusivo]]** y la **[[accessibility|accesibilidad]]** — marcos de diseño sobre a quién se atiende, y los que más se invocan en el trabajo sobre discapacidad y [[equity-in-ai-education|equidad]].
- **[[learning-design|Diseño del aprendizaje]]**, **[[curriculum-design|diseño curricular]]** y **[[design-thinking|pensamiento de diseño]]** — cómo se estructuran tareas, secuencias y programas antes de elegir ninguna herramienta.
- **[[change-management|Gestión del cambio]]** — si un sistema llega a adoptarse, lo que suele ser una cuestión institucional y no pedagógica.

## Medición y modelos computacionales

- **[[item-response-theory|Teoría de respuesta al ítem]]** — estimación de ítems y de la habilidad, y el modelo que hace interpretables los números de una prueba.
- **[[educational-measurement|Medición educativa]]** — el panorama de instrumentos, incluidas las medidas construidas específicamente para la [[ai-literacy|alfabetización en IA]].
- **[[assessment-validity|Validez]]** — si un instrumento mide el constructo que afirma medir, lo que decide si un resultado informado sostiene la afirmación teórica que se le asocia.
- **[[self-report-measures|Medidas de autoinforme]]** — la fuente de evidencia dominante y más frágil de esta literatura; se sabe que varios de los constructos anteriores divergen marcadamente entre el autoinforme y el desempeño.
- **[[knowledge-tracing|Seguimiento del conocimiento]]** y **[[student-modeling|modelado del estudiante]]** — estimar el estado de quien aprende a lo largo del tiempo a partir de datos de interacción.
- **[[cognitive-diagnosis|Diagnóstico cognitivo]]** — atribuir el desempeño a componentes de habilidad concretos, la contraparte de modelado de la enseñanza diagnóstica.
- **[[benchmark|Referencias comparativas]]**, la **[[ai-ed-evaluation|evaluación de la educación con IA]]** y la **[[psychometrically-aware-ai|conciencia psicométrica en el diseño de IA]]** — cómo se puntúan, comparan y auditan los sistemas y las intervenciones.
- **[[design-based-research|Investigación basada en el diseño]]** — el método que genera teoría a partir de intervenciones diseñadas en lugar de ponerla a prueba por anticipado.

## Teorías acuñadas para la era de la IA

Cinco propuestas construyen teoría en lugar de tomarla prestada. Son páginas de artículo y no nodos de concepto, porque cada una es un único argumento:

- **[[generativism-learning-theory|Generativismo]]** — una nueva teoría del aprendizaje que sostiene que las cuatro clásicas muestran limitaciones conceptuales significativas conforme se generaliza la [[generative-ai|IA generativa]].
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Coagencia epistémica]]** — un modelo de cómo quienes aprenden y los sistemas de IA producen conjuntamente conocimiento y comprensión.
- **[[absent-cognitive-baseline-2026|La línea base cognitiva ausente]]** — teoriza por qué el estudiantado nativo digital sobreestima su propio aprendizaje cuando la IA infla el desempeño.
- **[[yan-agentivism-learning-theory-ai-2026|Agentivismo]]** — una teoría de rango medio que nombra cuatro mecanismos (agencia delegada, monitoreo y verificación epistémicos, internalización reconstructiva y transferencia con apoyo reducido) y enuncia seis proposiciones comprobables.

- **[[boyd-ai-psychology-human-connection-2026|Adaptación relacional integrada con máquinas (MIRA)]]** — un modelo de rango medio de la IA como pareja y mediadora relacional, construido a partir de la investigación sobre apego, intercambio social y confianza epistémica; sus cuatro principios (reciprocidad lingüística, proximidad psicológica, confianza interpersonal, sustitución frente a mejora) predicen cuándo un sistema se siente como un confidente y no como una herramienta.

## Distinguir las tres etiquetas

Las palabras se usan de forma laxa en la literatura, y la diferencia merece un párrafo y no una página entera:

- **Una teoría explica un mecanismo** y predice qué ocurre cuando cambian sus piezas. Puede fallar, y por eso los estudios que la ponen a prueba pueden informar tamaños del efecto.
- **Un marco organiza o prescribe.** Nombra los componentes a los que prestar atención, normalmente sin predecir magnitudes, y no puede falsarse.
- **Un modelo es una representación formal**, casi siempre de la medición o del estado de quien aprende. Puede ajustarse, compararse y demostrarse erróneo de una manera que un marco no permite.
- **Las etiquetas se solapan.** La [[community-of-inquiry|comunidad de indagación]] es a la vez una teoría y un marco de diseño; la [[activity-theory-aied|teoría de la actividad]] es explicativa y analítica. Trate la etiqueta como una pista sobre lo que afirma una fuente, no como una categoría de archivo.

## Capas relacionadas

Dos páginas vecinas tratan deliberadamente de otra cosa. La [[philosophy-of-ai-in-education|filosofía de la IA en educación]] plantea preguntas normativas y conceptuales —para qué sirve la educación, si una máquina puede enseñar— y no predice tamaños del efecto; un estudio puede ser filosóficamente ingenuo y teóricamente sólido, o lo contrario. El [[theory-development-aied|desarrollo teórico]] es la metaactividad de construir, tomar prestada y revisar teoría, incluida la crítica constante de que gran parte del trabajo en [[ai-education|AIED]] aplica teoría existente en lugar de ponerla a prueba. Reunir marcos es una labor de catalogación; el desarrollo teórico trata de producirlos y revisarlos. [[learning-environments-as-systems|Los entornos de aprendizaje como sistemas]] es un tercer vecino. No es una teoría del aprendizaje y no predice tamaños del efecto, sino una postura sobre la unidad de análisis: un entorno de aprendizaje es un sistema de múltiples niveles cuyas partes interactúan, de modo que el nivel que mide un estudio es una decisión teórica y no una conveniencia de muestreo.

## Implicaciones para la práctica

- **El profesorado** que parte de un problema puede trabajar hacia atrás: si quienes aprenden no se implican, el [[icap-framework|ICAP]] y la [[self-determination-theory|TAD]] nombran causas distintas y sugieren soluciones distintas; si la pregunta es si adoptar una herramienta o no, los [[technology-acceptance-model|modelos de adopción]] y [[samr-model|SAMR]] preguntan cosas diferentes sobre ella.
- **Quienes diseñan el aprendizaje** sacan más partido de los marcos de diseño —el [[universal-design-for-learning|DUA]], el [[learning-design|diseño de aprendizaje]] y el [[scaffolding|andamiaje]]— emparejados con una teoría que prediga qué ocurre cuando se retira el andamiaje.
- **Quienes investigan** deberían indicar qué nodo afirma un estudio y si el diseño puede ponerlo a prueba de verdad; los modelos de medición ([[item-response-theory|TRI]], [[assessment-validity|validez de la evaluación]], [[self-report-measures|medidas de autoinforme]]) deciden si un resultado informado sostiene esa afirmación.
- **Quienes administran** se encuentran estos marcos como preguntas de adopción y cambio, donde un modelo por etapas suele usarse como relato de madurez en lugar de como instrumento.

## Lo que los marcos no pueden hacer

Los marcos no son evidencia. Suelen tomarse prestados de contextos anteriores a los LLM y los localiza quien los aplica, pueden funcionar como marca, y los modelos por etapas invitan a una adopción mecánica que informa de un avance por niveles en lugar de aprendizaje. Las afirmaciones que se apoyan en un marco deben leerse junto a [[limitations-in-aied-research|las limitaciones transversales del campo]], la [[assessment-validity|validez]] de lo que haya medido el resultado y los límites conocidos del [[self-report-measures|autoinforme]].

**Los marcos no se traducen solos en tareas.** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson et al. (2026)]] codificaron 33 diseños [[higher-ed|universitarios]] de [[assessment|evaluación]] frente al marco nacional australiano de evaluación con IA y encontraron que la alineación se concentraba donde las demandas coincidían con rutinas de tareas familiares y prácticamente desaparecía donde los términos portables necesitaban interpretación local o autoridad de programa. Piden traducciones trabajadas, no definiciones más estrictas.

La alineación entre mecanismo y teoría puede ser, aun así, decisiva: una síntesis temática de 55 estudios sobre [[game-based-learning|aprendizaje basado en juegos]] apoyado por IA encontró que la eficacia dependía de si el mecanismo de IA ponía en acto la pedagogía a la que debía servir, y no de la sofisticación algorítmica ([[ai-game-based-learning-systematic-review-2026|Kaşarcı y Yurt (2026)]]).

Una revisión integradora crítica clasifica en cinco modos cómo absorben la IA los marcos educativos: aplicación, especificación contextual, extensión de constructos, reconfiguración relacional y síntesis específica de IA [[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas y Kotsis]]. El respaldo se adelgaza a medida que crece la afirmación. Los dos primeros se apoyan en demostraciones y redefiniciones, la extensión en el desarrollo de escalas y el consenso de expertos, y los dos últimos solo en el argumento.

## Concepciones erróneas

**«Aplicar una teoría prestada a una herramienta de IA es usar teoría.»** Gran parte de este campo aplica teoría prestada en lugar de ponerla a prueba, y la diferencia está en si el marco hizo una predicción que podía haber fallado. Cuando un estudio informa de una ganancia bajo el estandarte de un marco sin comprometerse con ninguna predicción falsable, no se ha aprendido nada sobre el marco: un resultado consistente con todas las teorías del catálogo no es evidencia de ninguna.

**«El valor de un marco es lo bien que describe un sistema que ya ha construido.»** Eso es etiquetado a posteriori. Una taxonomía que acomoda cualquier diseño no tiene poder discriminante, y por eso los marcos descriptivos deben juzgarse por lo que excluyen. La pregunta de evaluación no es «¿encaja mi sistema en esto?» sino «¿qué tipo de sistema diría este marco que está mal?».

**«Las teorías del aprendizaje, los modelos de quien aprende y los marcos de adopción son lentes intercambiables.»** Responden a preguntas distintas —cómo ocurre el aprendizaje, cuál es el estado de quien aprende y por qué se difunde una práctica— y sus tipos de evidencia difieren en consecuencia. Elegir la capa equivocada produce un estudio que mide la variable correcta contra la predicción equivocada, lo que se lee como un resultado nulo cuando es un error de categoría.

**«Más marcos significan un campo más maduro.»** Los marcos acuñados para la era de la IA se acumulan más rápido de lo que se prueban, y la acumulación sin falsación es un síntoma y no un progreso. La madurez se manifiesta en predicciones rivales que se resuelven, no en el crecimiento del vocabulario.
