---
title: "Bibliotecarios"
created: "2026-09-28T20:10:55-04:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [scaffolding, inquiry-based-learning, collaborative-learning, metacognition]
technology: [generative-ai, llm, knowledge-graph, recommender-systems-and-learning-paths, human-in-the-loop-ai, educational-nlp]
ethics: [trust, trust-calibration, ethics]
institutions: [governance, educational-policy-ai]
assessment: [academic-integrity]
audience: [librarians, learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [ai-literacy, information-and-media-literacy, libraries, evaluative-judgment, critical-thinking, academic-integrity, human-in-the-loop-ai, human-ai-collaboration, recommender-systems-and-learning-paths, knowledge-graph, scaffolding, inquiry-based-learning, research-methods-aied, higher-ed, learners]
connected_articles: [ai-assisted-seminar-learning-information-literacy-2026, genai-academic-search-workshop, maybee-disruptive-partnerships-sap-2025, aarc-ai-research-competency-2026, pearls-epistemic-verification-2026, hingle-collaborative-ai-literacy-2025, ithaka-sr-ai-skills-college-graduates-2026, bird-multimodal-educational-literature-2026, cognitive-offloading-llm-synthesis-writing, citation-errors-hallucinations-computing-education-2026]
translation_of: concepts/librarians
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
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Bibliotecarios**: los profesionales de las bibliotecas y de la información que enseñan alfabetización informacional, atienden consultas de investigación, construyen colecciones y sistemas de descubrimiento y, cada vez más, ocupan el lugar de contraparte humana frente a las herramientas de búsqueda y recomendación con IA. En la investigación aparecen como las personas que se ocupan de la cuestión de credibilidad que un modelo no puede resolver —si una patente, una norma técnica o un informe sectorial merece ser tenido en cuenta— y como socios en el codiseño de cursos y políticas. Su lugar en la [[ai-education|IA en la educación]] es, por tanto, doble: como educadores que enseñan la evaluación de fuentes y la estrategia de búsqueda, y como la [[human-in-the-loop-ai|capa humana]] dentro de sistemas construidos en torno a la recuperación con IA.

La selección de textos es una parte de ese trabajo para la que ahora existe una herramienta. La interfaz sin código de Bird fusiona un transformador ajustado con características de [[educational-nlp|lingüística computacional]] para devolver el Key Stage, la edad lectora y el vocabulario clasificado de un texto pegado, alcanzando un F1 de 0,996 donde ninguna familia de modelos se acercó ([[bird-multimodal-educational-literature-2026|Bird, 2026]]).

## Preguntas para reflexionar

- La IA puede responder ahora en segundos la consulta factual de referencia que antes atendía un bibliotecario. ¿Qué parte de ese trabajo fue alguna vez *la respuesta*, y qué parte era el juicio sobre si una fuente merecía credibilidad?
- En el estudio sobre el bibliotecario integrado, las preguntas de evaluación de fuentes dominaron las consultas (38,5%) justo en los casos en que la IA tenía menos confianza. ¿Es un fallo de diseño que hay que corregir o evidencia de que el juicio de credibilidad resiste la automatización?
- [[genai-academic-search-workshop|El taller CHIIR 2026]] informó de una brecha de [[trust|confianza]]: el estudiantado [[trust-calibration|confía en exceso]] en la IA generativa mientras que el profesorado desconfía de ella. ¿Quién cierra una brecha así: un bibliotecario, un docente o una interfaz que muestra sus fuentes y su confianza?
- [[ithaka-sr-ai-skills-college-graduates-2026|Ithaka S+R]] encontró que las instituciones carecen tanto de un consenso sobre qué son las habilidades en IA como de un marco para evaluarlas. ¿Es la enseñanza de la alfabetización informacional el hogar natural de ese trabajo, y afirmarlo supone pedir a las [[libraries|bibliotecas]] que carguen con un peso que su plantilla no puede asumir?

## Introducción

Los bibliotecarios son los profesionales que se sitúan entre la pregunta de quien aprende y el registro académico: bibliotecarios de referencia y de enlace, especialistas temáticos, bibliotecarios docentes que imparten [[information-and-media-literacy|alfabetización informacional]] y el personal que gestiona colecciones y repositorios. En la [[ai-education|IA en la educación]] se los nombra mucho menos que al [[teacher-role|profesorado]] y a quienes [[administrator|administran]], pero tienen un papel específico y comprobable. Son la respuesta humana al problema de credibilidad que crea la [[generative-ai|IA generativa]]; enseñan la alfabetización informacional y el [[evaluative-judgment|juicio evaluativo]] en lugar de limitarse a proporcionar fuentes, esa enseñanza depende de ellos y, en el caso más sólido, son un componente diseñado de un sistema de IA y no un servicio al margen de él.

El rol es distinto del de sus vecinos. Quienes [[educational-technology-developers|desarrollan tecnología educativa]] construyen los sistemas de recuperación y recomendación; los bibliotecarios deciden en qué no debe confiarse que concluyan esos sistemas. La [[academic-integrity|integridad académica]] enmarca el uso de la IA como autoría y declaración; el encuadre del bibliotecario —atribución, procedencia, acceso— es adyacente pero más concreto.

## La alfabetización informacional como enseñanza, no solo como asistencia

La evidencia más detallada sobre este rol procede de [[ai-assisted-seminar-learning-information-literacy-2026|la plataforma de seminarios con bibliotecario integrado de Huang]], construida para equipos de investigación de ingeniería en un cuasiexperimento con 60 estudiantes de tres programas a lo largo de ocho semanas (30 en la plataforma integrada, 30 en instrucción bibliotecaria convencional). El grupo integrado ganó 0,78 puntos en un instrumento de alfabetización informacional de cinco puntos basado en los estándares de ACRL, frente a 0,25 en los controles, con las mayores ganancias intragrupo en habilidades de búsqueda (+0,87) y evaluación de fuentes (+0,83), seguidas de la síntesis de información (+0,73) y la conciencia sobre el [[ethics|uso ético]] (+0,70). Cabe destacar que solo los ítems basados en el desempeño siguieron produciendo efectos grandes, así que las ganancias no son puramente confianza. Lo que se enseñó se corresponde con el trabajo bibliotecario: formulación de estrategias de búsqueda, valoración de fuentes, citación y navegación de repositorios, las cuatro categorías que después dominaron los registros de consultas.

La literatura más amplia añade una cuestión de plantilla y de modalidad de impartición. [[genai-academic-search-workshop|El informe del taller CHIIR 2026]] describe el [[curriculum-design|currículo]] de alfabetización digital de 15 semanas de una bibliotecaria, construido a partir de una encuesta a 2.076 estudiantes y 101 bibliotecarios, y recoge el juicio de quienes presentaron de que los talleres de una sola sesión dejan al estudiantado con una base mal comprendida; el mismo informe cifra el alcance docente de una bibliotecaria en unos 1.700 estudiantes de primer año.

## Donde la IA era más débil, el bibliotecario cargó con el peso

La plataforma de seminarios repartió el trabajo de forma deliberada: los algoritmos se encargaban de la recuperación a escala y las personas de la evaluación bajo incertidumbre. Los registros muestran que el trabajo se concentró donde hacía falta juicio: la evaluación y el apoyo a la búsqueda constituyeron la mayor parte de la carga, y el 73,4% de las solicitudes se respondió en menos de seis horas. Los autores conectan esto directamente con el rendimiento del modelo: el [[recommender-systems-and-learning-paths|motor de recomendación]] alcanzó una precisión de 0,68 y una exhaustividad de 0,61, por encima de una línea base de palabras clave booleanas (0,52 y 0,48), pero todavía insuficiente para juicios de credibilidad sobre patentes y normas, y el manejo de consultas en lenguaje natural respondió correctamente el 72,8% de las consultas específicas de ingeniería. La satisfacción siguió el mismo orden —la asistencia del bibliotecario fue la más alta, con 4,3 sobre 5,0, por delante de las recomendaciones (4,1), las consultas (3,9), los seminarios (3,8), las rutas de aprendizaje (3,6) y el [[knowledge-graph|grafo de conocimiento]] (3,4)—, y las entrevistas registraron que 21 de 30 estudiantes mencionaron la confianza en la presencia de los bibliotecarios. El uso fue heterogéneo: 11 de 30 se apoyaron en la IA, 8 en los bibliotecarios y 11 usaron ambos.

La tensión corta en ambos sentidos. Los casos que la IA manejaba peor eran cuestiones de credibilidad, y los propios autores de la plataforma concluyen que mantener a una persona experta en el punto de decisión sobre la credibilidad es la lección práctica. Pero el estudio es de un solo sitio y no aleatorizado, sus tres componentes nunca se aislaron y los autores califican los resultados de «meramente preliminares», señalando que nunca se comprobó la persistencia una vez retirado el apoyo del bibliotecario. Si la capa humana fue la causa de las ganancias o la red de seguridad en torno a un recomendador con una precisión de 0,68 sigue siendo una cuestión abierta.

## Codiseño, colaboración y quién paga la verificación

Los bibliotecarios aparecen también como codiseñadores y no como proveedores de servicios. [[maybee-disruptive-partnerships-sap-2025|Maybee, LeGrand y Fundator]] documentan Partners for Algorithmic Literacy en Purdue, una comunidad de aprendizaje de seis semanas entre estudiantado y profesorado facilitada por bibliotecarios académicos, en la que [[undergraduate-education|estudiantes de grado]] y docentes coproducen [[educational-policy-ai|políticas]] de curso sobre IA y [[group-work|proyectos de grupo]] integrados con IA. Los autores lo enmarcan como alternativa a las narrativas de déficit sobre el [[ai-misuse-learning-harm|mal uso de la IA]] por parte del estudiantado, y las [[reflection|reflexiones]] del estudiantado del programa SPIRaL muestran una alfabetización informacional que se reaprende: al principio los participantes la equiparaban a la evaluación de fuentes y después pasaron a leerla como una práctica académica por capas vinculada a la [[agency|agencia]]. Ese giro —de comprobar fuentes a juzgar la producción de conocimiento— es el que el bibliotecario está en posición de producir.

Otros dos hilos marcan los límites del rol. [[pearls-epistemic-verification-2026|El marco PEARLS]] nombra el acceso, la legitimidad y la fuente entre sus seis dimensiones de verificación y señala que la verificación consume acceso a bases de datos, lenguaje disciplinar y a veces herramientas de pago, de modo que [[learners|quienes aprenden]] con menos recursos soportan una carga mayor para demostrar un uso responsable, y los bibliotecarios figuran entre las partes que exige el codiseño. [[aarc-ai-research-competency-2026|El marco AARC]] hace explícito el objetivo instructivo: verificar, citar y reflexionar como compromisos recurrentes, evaluados a través del proceso de investigación —incluida la detección de fabricaciones y sesgos— y no del producto. La revisión de [[hingle-collaborative-ai-literacy-2025|Hingle y Johri]] muestra que los mismos diseños que ya usan las bibliotecas se transfieren: los beneficios del [[collaborative-learning|trabajo en grupo]] para la alfabetización informacional se generalizan al aprendizaje de la [[ai-literacy|alfabetización en IA]], incluso con [[agentic-ai|agentes de IA]] como socios.

El rol tiene también una cara laboral que los estudios anteriores no miden. Murph sostiene que la respuesta de la profesión a la IA generativa se dirigió casi por completo al estudiantado (sesiones de prompting de una sola vez, diapositivas de ética para quienes escriben en primer año), mientras que lo que las herramientas hacen a las tareas del propio bibliotecario quedó sin preguntar. Esa exposición se concentra por debajo de la línea profesional: personal de apoyo al que se le dice que pruebe Copilot y estudiantes empleados de cuyas horas depende la biblioteca. Las partes del trabajo que construyen juicio son también las más fáciles de ceder, un riesgo de [[deskilling|pérdida de habilidades]] que precede a cualquier decisión de plantilla. La biblioteconomía es 82,5 % mujeres, lo que convierte la capa que la profesión dejó sin formar en una cuestión distributiva y no de horarios ([[murph-ai-labor-academic-libraries-2025|Murph, 2025]]).

## Implicaciones para la práctica

- **Mantener a una persona en el punto de decisión sobre la credibilidad.** Una precisión en torno a 0,68 dejó sin correspondencia aproximadamente un tercio del material recuperado, y la evaluación de fuentes fue el tipo de consulta más solicitado: una señal de diseño para cualquier capa de búsqueda o recomendación con IA.
- **Tratar la alfabetización informacional como enseñanza.** Las ganancias que se mantuvieron en los ítems basados en el desempeño fueron la estrategia de búsqueda y la valoración de fuentes, que los bibliotecarios docentes ya enseñan y que atribuir y verificar la salida de la IA también requiere ([[academic-integrity|integridad académica]], [[critical-thinking|pensamiento crítico]]).
- **Diseñar para itinerarios heterogéneos.** Con grupos aproximadamente iguales que preferían la IA, los bibliotecarios o ambos, el enrutamiento de las consultas por materia y carga de trabajo absorbió 312 de ellas, con 10,4 por participante; una única ruta obligatoria atenderá mal a parte del estudiantado.
- **Hacer visibles la confianza y las fuentes.** La línea del taller sobre la búsqueda como aprendizaje pregunta qué procesos cognitivos no deberían delegarse y reclama interfaces que preserven los puntos de decisión: un [[scaffolding|andamiaje]] que los bibliotecarios pueden especificar desde su estándar de trabajo habitual de visibilidad de las fuentes.
- **Presupuestar la capa humana, no solo el modelo.** Las consultas se respondieron en horas y a escala porque el personal se enrutó de forma deliberada; suponer que quienes aprenden gestionarán solos el juicio de credibilidad traslada ese coste a las personas menos equipadas para asumirlo.

## Concepciones erróneas

**«Los bibliotecarios son periféricos para la IA en la educación.»** Tienen un papel específico y comprobable, y la evidencia lo mide. A lo largo de **312 consultas (10,4 por participante)**, la evaluación y la calidad de las fuentes representaron el **38,5%**, la formulación de estrategias de búsqueda el **29,2%**, la gestión de citas el **18,6%** y la navegación de repositorios el **13,7%**, y el **73,4% se respondió en menos de seis horas**. Eso no es un servicio periférico; es la función de alfabetización informacional cargando con el peso que la IA no pudo.

**«La búsqueda con IA responde a las preguntas que el estudiantado solía llevar a un bibliotecario.»** En el estudio del bibliotecario integrado, **las preguntas de evaluación de fuentes dominaron las consultas (38,5%) precisamente en los casos en que la IA tenía menos confianza**. La incertidumbre de la herramienta derivó el trabajo hacia la capacidad humana que podía resolverlo, lo que convierte el patrón observado en una división del trabajo y no en una obsolescencia.

**«La alfabetización informacional es una sesión de inducción puntual.»** Es enseñanza, no asistencia: las preguntas con las que llega el estudiantado son problemas de evaluación y estrategia —¿es creíble esta fuente?, ¿cómo busco esto?—, que son habilidades enseñables y no transacciones que completar. Tratar el servicio como asistencia convierte un currículo en un mostrador de ayuda y pierde la capacidad duradera.

**«Quién paga la verificación es problema de otra persona.»** La carga de consultas recae en la plantilla bibliotecaria, y la pregunta del propio artículo es si pedir a las bibliotecas que la asuman excede su número de personas. El codiseño y la colaboración son las respuestas que recomienda la literatura precisamente porque el coste de verificación es real y recae en una unidad que no lo presupuestó.
