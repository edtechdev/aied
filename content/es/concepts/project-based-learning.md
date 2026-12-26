---
title: Aprendizaje basado en proyectos
created: "2026-09-28T18:15:22-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
pedagogy: [active-learning, collaborative-learning, project-based-learning]
technology: [educational-robotics]
level: [higher ed, k 12]
confidence: high
connected_concepts: [problem-based-learning, active-learning, experiential-learning, collaborative-learning, educational-robotics, game-based-learning, computational-thinking, higher-ed, pedagogy, arts-and-media-education]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, genai-counter-learner-groupthink-2025, bots-blocks-project-based-robotics-education-2026, game-based-gamified-robotics-education-review-2026, genai-literacy-training-teacher-education-dbr-2026, roboblockly-conversational-block-robotics-ct-2026, white-wu-robotics-ai-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, creative-project-approach-ai-early-childhood-2025, spec-driven-development-ai-agents-sdpbl-2026, ai-ive-pbl-vocational-design-creativity-2026, alvarado-mendoza-project-learning-pathway-writing-autonomy-2026, li-genai-project-based-learning-ai-literacy-scoping-review-2027]
connected_faqs: [ai-help-hurt-collaborative-learning]
translation_of: concepts/project-based-learning
source_updated: "2026-12-24T08:25:26-05:00"
translation_note: "Traducción automática de la página en inglés, todavía sin revisar por una persona hablante nativa."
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
---

*Traducción automática de la página en inglés, todavía sin revisar por una persona hablante nativa.*

> **El aprendizaje basado en proyectos (ABP)** — una [[pedagogy|pedagogía]] activa y centrada en quien aprende, en la que el estudiantado aprende participando en proyectos extensos y del mundo real que requieren indagación, resolución de problemas y la aplicación del conocimiento para producir resultados tangibles. El ABP pone el énfasis en la [[agency|autonomía]] del estudiantado, la colaboración y las [[authentic-assessment|tareas auténticas]], y se usa ampliamente con tecnología —incluida la [[educational-robotics|robótica educativa]] y la IA— para ofrecer al [[learners|estudiantado]] proyectos prácticos y significativos. Contrasta con la enseñanza puramente teórica o basada en clases magistrales.

## Preguntas para reflexionar

- Piense en la última vez que «aprendió haciendo» de verdad: construyendo, diseñando o creando algo real. ¿Qué hizo que esa experiencia perdurara en comparación con una clase magistral a la que asistió esa misma semana? ¿Cómo podría transferirse esa diferencia a la forma en que el estudiantado aprende IA o robótica?
- El ABP y el aprendizaje basado en problemas se confunden con frecuencia, pero difieren: uno se centra en producir un proyecto tangible y el otro en resolver un problema mal estructurado. Antes de leer, ¿cómo distinguiría los dos, e importa su respuesta para cómo debería diseñarse un curso?
- Un estudio de robótica abordó una «brecha teoría-práctica» con un proyecto ágil que abarcó todo un semestre. Pensando en su propio campo, ¿dónde suele abrirse la brecha entre lo que se enseña al estudiantado y lo que realmente puede hacer, y qué necesitaría un enfoque basado en proyectos para cerrarla?
- El ABP hace hincapié en la autonomía del estudiantado, la colaboración y las tareas auténticas. Pero el estudiantado difiere en su disposición a dirigirse a sí mismo. ¿Qué podría salir mal si se introdujeran proyectos extensos en un aula sin apoyo para la autodirección, y a quién perjudicaría más?
- El ABP aparece ampliamente emparejado con la gamificación y la robótica educativa en la investigación. Desde su experiencia, ¿es la diversión/[[student-engagement|implicación]] siempre un indicador fiable del aprendizaje profundo, o puede un «juego» bien puntuado enmascarar una comprensión superficial?
- Antes de seguir leyendo, pregúntese: ¿qué evidencia concreta le convencería de que el aprendizaje basado en proyectos supera realmente a la instrucción basada en clases magistrales para un resultado de aprendizaje específico, y qué difícil es reunir esa evidencia en un curso real?

## Introducción

El ABP está estrechamente relacionado con el [[active-learning|aprendizaje activo]], el [[experiential-learning|aprendizaje experiencial]], el [[collaborative-learning|aprendizaje colaborativo]] y la pedagogía [[constructivist|constructivista]]. Es especialmente valioso para la educación en IA y robótica porque estos campos son inherentemente aplicados: el estudiantado comprende mejor los robots, los algoritmos y los sistemas cuando los construye y los pone a prueba en contextos de proyecto. El ABP también fomenta el [[computational-thinking|pensamiento computacional]], la resolución de problemas y la [[self-regulated-learning|autodirección]].

El aprendizaje basado en proyectos está estrechamente relacionado con —pero es distinto de— el [[problem-based-learning|aprendizaje basado en problemas]]: ambos están centrados en quien aprende y guiados por el contexto, pero el aprendizaje basado en problemas se centra en un *problema* mal estructurado cuya solución requiere indagación y construcción de conocimiento, mientras que el aprendizaje basado en proyectos se centra en producir un *proyecto* o artefacto tangible. Los dos se confunden con frecuencia, y muchos marcos de IA en educación recurren a ambos (véase la página sobre el [[problem-based-learning|aprendizaje basado en problemas]] para su tratamiento en la era de la IA).

### Cómo aparece el ABP en la investigación

El trabajo basado en proyectos puede ser una vía hacia un uso selectivo de la IA. [[alvarado-mendoza-project-learning-pathway-writing-autonomy-2026|Alvarado-Mendoza et al. (2026)]] examinaron una intervención de aprendizaje basado en proyectos de una semana con estudiantes universitarios de inglés como lengua extranjera en Ecuador mediante un diseño cuantitativo de pretest-postest con un solo grupo, emparejando una tarea de redacción de correos electrónicos con encuestas sobre planificación, autocomprobación y uso de IA. Las puntuaciones de escritura aumentaron y quienes aprendieron describieron un uso más selectivo de la IA generativa; el profesorado informó de alta motivación junto a una división desigual de las tareas. Sin grupo de control, con distinto acceso a la IA entre ocasiones y con medidas de autonomía autoinformadas, los resultados son cambio observado y no un efecto causal.

- **Proyectos de robótica:** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] presenta un enfoque ágil, que abarca todo un semestre y basado en proyectos, para enseñar robótica en un programa aplicado de [[cs-education|informática]], abordando la brecha teoría-práctica.
- **El Enfoque por Proyectos en la primera infancia con agentes de IA:** [[creative-project-approach-ai-early-childhood-2025|Yang, Li y Lee (2025)]] extienden la forma fundacional del ABP —el Enfoque por Proyectos (Katz y Chard), una investigación colaborativa prolongada sobre un tema del mundo real— a la [[early-childhood-elementary-ai-education|primera infancia]], y proponen un **Enfoque por Proyectos Creativo** en cinco pasos que integra [[agentic-ai|agentes de IA]] y [[educational-robotics|robots]] (robots de programación y robots sociales generativos) en los proyectos para fomentar el [[creativity|aprendizaje creativo]] de los niños más pequeños. Los cinco pasos —identificar las necesidades de aprendizaje, facilitar la interacción niño-robot guiada por el [[teacher-role|docente]], situar la IA en contextos, calibrar el equilibrio entre automatización y creatividad, y evaluar los resultados— mantienen al docente como facilitador que guía la indagación, y sitúan el ABP como el vehículo natural para el uso de la IA apropiado al desarrollo con quienes aprenden en la edad más temprana.
- **Emparejamiento con la gamificación:** [[game-based-gamified-robotics-education-review-2026|Una revisión sistemática]] encontró que la [[game-based-learning|gamificación]] en la educación en robótica favorecía fuertemente el aprendizaje basado en proyectos (p = 0,009).

El único [[meta-analysis-systematic-review|metaanálisis]] de tres niveles de este emparejamiento agrupa 22 estudios controlados (66 tamaños del efecto, de enero de 2023 a abril de 2026) y estima un efecto grande para el ABP/PjBL apoyado por IA generativa, g = 0,819, IC del 95% [0,655, 0,983], aunque el análisis de sensibilidad PET-PEESE de los autores reduce la estimación a g = 0,378, de modo que la cifra titular debe leerse como potencialmente inflada ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]). El tipo de herramienta moderó el efecto de forma significativa (QM = 14,301, p < 0,001): un chatbot general usado directamente agrupó más alto (g = 0,970) que los sistemas personalizados e integrados en plataformas de curso, pacientes virtuales o agentes (g = 0,455), lo que sugiere que cómo se integra una herramienta importa más que qué modelo se elige.

- **Alfabetización en IA y codiseño:** el ABP subyace a muchas intervenciones de [[ai-literacy|alfabetización en IA]] y de [[teacher-education|formación docente]], en las que quienes aprenden cocrean herramientas o recursos de IA.
- **Estudiantes como diseñadores de agentes a escala:** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] hicieron que 345 [[undergraduate-education|estudiantes de grado]] de un curso de diseño de software con 700 estudiantes construyeran cada uno un [[conversational-ai|agente conversacional]] que explicara tres patrones de diseño a un compañero: la Parte A un tutorial guiado y con andamiaje de Dialogflow CX, la Parte B una tarea de diseño abierta. La apertura fue el tema positivo principal (22,3%) mientras que las instrucciones poco claras encabezaron los negativos (23,7%), y el aprendizaje percibido se correlacionó con las puntuaciones de los cuestionarios solo de forma modesta (r = 0,161–0,315). La lección de diseño para el ABP: los artefactos creados por estudiantes pueden llevar los beneficios de pertenencia de las aulas invertidas por el propio estudiante a los contextos de herramientas de IA, pero la evidencia exploratoria, sin grupo de control, respalda las afirmaciones sobre implicación y no una superioridad causal.
- **ABP de software apoyado por agentes de IA:** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka et al. (2026)]] integraron el Desarrollo Dirigido por Especificaciones con [[agentic-ai|agentes de IA]] en un curso de ABP de software para estudiantes de grado organizado en equipos, estructurando los proyectos en fases de investigación, planificación, implementación y revisión, emparejadas con comprobaciones de comprensión dirigidas por el docente.
- **Estudios de RV inmersiva con un agente docente integrado:** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al. (2026)]] especifican el modelo **AI-IVE-PBL** para la [[vocational-education|formación profesional]] en [[design-education|diseño]], emparejando el ABP con un entorno virtual inmersivo habilitado por IA (cascos de [[virtual-and-augmented-reality|RV]] más un asistente docente respaldado por un [[llm|LLM]]). Las restricciones habituales del ABP para quienes aprenden en formación profesional —equipamiento limitado, escenarios difíciles de replicar, [[scaffolding|andamiaje]] docente tardío— las absorben la inmersión más un agente dentro de la sesión, y el modelo se plantea como un bucle de cinco fases (descubrimiento, visión, modelado, comunicación, refinamiento) con un actor y un artefacto nombrados por fase, impulsado por un discurso sostenido de desarrollo de ideas. En un cuasiexperimento de 12 semanas (n = 63) la condición elevó la capacidad de diseño y la capacidad creativa y aumentó la [[student-engagement|implicación cognitiva y conductual]], a la vez que dejó sin cambios la novedad nocional (pensamiento innovador) y la implicación afectiva, un recordatorio de que las partes específicas del diseño y las partes nocionales del valor de un proyecto no se mueven juntas.

- **Perturbar el plan para comprobar la comprensión.** En un curso de 96 horas de gestión del desarrollo de software, el personal introduce un requisito no anunciado en cada demostración de sprint, con el razonamiento de que un equipo que no puede absorber un giro en los sprints restantes no ha entendido la arquitectura que construyó su [[agentic-ai|agente]]. Los autores llaman a la solicitud de cambio uno de sus instrumentos más eficaces: generar un sistema que funciona es fácil, refactorizarlo ante un cambio repentino de alcance no lo es. La comprobación la lleva el propio ritmo de los sprints en lugar de añadirse cuando el artefacto está terminado, así que un equipo se la encuentra siete veces antes de la defensa final ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela y Schenone, 2026]]).

El ABP se conecta con el [[active-learning|aprendizaje activo]], el [[experiential-learning|aprendizaje experiencial]], el [[collaborative-learning|aprendizaje colaborativo]], la [[educational-robotics|robótica educativa]], el [[game-based-learning|aprendizaje basado en juegos]], el [[computational-thinking|pensamiento computacional]] y la pedagogía de la [[higher-ed|educación superior]] y [[k-12]].

- **El ABP apoya el aprendizaje de robótica potenciado por IA.** La [[educational-robotics-pathways-2026|investigación sobre trayectorias]] muestra que los planes de estudio de robótica e IA basados en proyectos permiten al estudiantado de [[secondary-education|secundaria]] aprender mediante la participación en la práctica del mundo real, el diseño y la expresión creativa lúdica.

## El ABP en los cursos de alfabetización en IA

- **Medir el ABP en los cursos de alfabetización en IA.** Zhu y Kong (2026) desarrollaron y validaron una escala de aprendizaje basado en proyectos de IA (AI-PBLS) fundamentada en las experiencias de estudiantes de secundaria y de universidad de Hong Kong, y la usaron para mostrar que el ABP percibido fomenta la satisfacción con el curso de alfabetización en IA a través de los mecanismos mediadores de la potenciación en la [[problem-solving|resolución de problemas]] con IA y la conciencia [[ethics|ética]] en IA. La escala ofrece a los [[research-methods-aied|investigadores]] un instrumento validado, y el hallazgo de mediación refuerza el caso del ABP como vehículo que construye confianza y razonamiento ético —y no solo contenido— en la [[ai-education|educación en IA]].

- **Una revisión de alcance encuentra una base delgada y mayormente centrada en herramientas.** Li et al. (2027) cartografiaron ocho estudios de aprendizaje basado en proyectos apoyado por IA generativa que medían o abordaban la alfabetización en IA, todos de 2025–2026 ([[li-genai-project-based-learning-ai-literacy-scoping-review-2027|Li et al. (2027)]]). ChatGPT u otro modelo basado en texto apareció en siete proyectos; las especificaciones del modelo, los límites de rol entre quien aprende y la IA y las medidas validadas de alfabetización rara vez se documentaron, y ninguno evaluó el acceso diferencial.

### El ABP con narración digital en la era de la IA

- El aprendizaje basado en proyectos combinado con la [[storytelling-in-education|narración digital]] ofrece una respuesta pedagógica a la [[generative-ai|IA generativa]] en la educación en arte y diseño. Un estudio de caso integrado de 15 semanas con 426 estudiantes de grado implementó un marco ABP-ND en el que la narración digital sirvió como metodología principal para que el estudiantado tradujera el patrimonio cultural local a narrativas [[multimodal|multimodales]] emocionalmente resonantes, cultivando las capacidades creativas de las que carece la IA.

## Implicaciones para la práctica

**Para el profesorado**

- Redacte el encuadre de la tarea antes de elegir la herramienta. La apertura fue el tema positivo principal (22,3%) y las instrucciones poco claras el negativo principal (23,7%), así que la ambigüedad es donde el ABP con IA falla de verdad.
- Puntúe el aprendizaje por separado de la satisfacción. El aprendizaje percibido se correlacionó con las puntuaciones de los cuestionarios solo en r = 0,161-0,315, así que una cohorte contenta no es un resultado medido.
- Considere el chatbot general antes que la plataforma personalizada. Un chatbot general usado directamente agrupó más alto (g = 0,970) que los sistemas personalizados e integrados en plataformas de curso, pacientes virtuales o agentes (g = 0,455).
- Trate g = 0,819 como un límite superior. Una corrección PET-PEESE lo reduce, y 22 estudios con 66 tamaños del efecto son una base estrecha para una afirmación de diseño.

**Para quienes desarrollan**

- El hallazgo de moderación es una advertencia de producto: integrar un chatbot en un entorno hecho a medida coincidió con un efecto agrupado *menor*. Valide que la personalización añade valor de aprendizaje y no solo comodidad supuesta.
- Si publica un módulo de ABP, la capa de instrucción es la función que se gana el resultado, no el modelo.

## Concepciones erróneas

- **«El efecto del ABP es grande, así que el ABP con IA es fiablemente grande.»** El único metaanálisis de tres niveles de este emparejamiento agrupa **22 estudios controlados (66 tamaños del efecto)** y estima un efecto grande, **g = 0,819, IC del 95% [0,655, 0,983]**, pero una corrección PET-PEESE lo reduce, y la estimación describe los estudios agrupados y no el diseño en general.
- **«Personalizar la herramienta mejora el resultado.»** El tipo de herramienta moderó el efecto de forma significativa (**QM = 14,301, p < 0,001**), y la dirección es contraintuitiva: un **chatbot general usado directamente agrupó más alto (g = 0,970)** que los sistemas **personalizados e integrados en plataformas de curso, pacientes virtuales o agentes (g = 0,455)**. La herramienta desnuda superó a la diseñada, lo que va en contra de suponer que los productos hechos a propósito son la mejor compra.
- **«Lo difícil para el estudiantado es la apertura.»** En los datos de percepción del estudiantado, **la apertura fue el tema positivo principal (22,3%)** mientras que **las instrucciones poco claras encabezaron los negativos (23,7%)**. El estudiantado agradeció la libertad y objetó la ambigüedad, una distinción que importa porque la solución es distinta: un encuadre de la tarea más claro, no menos trabajo abierto.
- **«Quienes disfrutaron aprendieron más.»** El aprendizaje percibido se correlacionó con las puntuaciones de los cuestionarios solo de forma **modesta (r = 0,161-0,315)**. La satisfacción y el aprendizaje medido se relacionan débilmente aquí, así que una evaluación positiva del ABP no es por sí misma evidencia de que se alcanzaran los objetivos de aprendizaje.
