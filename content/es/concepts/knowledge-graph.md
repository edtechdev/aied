---
title: Grafo de conocimiento
created: "2026-09-28T19:11:29-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
connected_resources: [context-aideatext]
confidence: high
translation_of: concepts/knowledge-graph
source_updated: "2026-12-21T19:55:58-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Grafo de conocimiento** — una representación estructurada de conceptos y sus relaciones, usada para modelar el conocimiento de un dominio, la comprensión del estudiantado y las dependencias de aprendizaje en los sistemas de [[ai-education|IA en la educación]]. Los grafos de conocimiento permiten a los sistemas de IA razonar sobre lo que el estudiantado sabe, lo que necesita aprender a continuación y cómo se relacionan los conceptos entre sí.

## Preguntas para reflexionar

- Un grafo de conocimiento captura no solo los conceptos, sino también sus relaciones: prerrequisitos, similitud, jerarquía. ¿Por qué podría ser más útil para un sistema adaptativo saber cómo se relacionan los conceptos que una lista plana de habilidades?
- ¿Cómo son las relaciones de prerrequisito en un dominio como el suyo? ¿Se le ocurre algún tema en el que el estudiantado tropiece habitualmente por carecer de un concepto fundacional que el grafo revelaría?
- Los grafos de conocimiento se usan para detectar lagunas de conocimiento, allí donde a [[learners|quien aprende]] le faltan conceptos fundacionales. ¿Cómo podría cambiar lo que un tutor de IA decide enseñar a continuación el hecho de sacar a la luz esa laguna?
- Los grafos de conocimiento pueden construirse a mano o automáticamente por LLM a partir de texto educativo. ¿Cuáles son los riesgos de dejar que una IA construya la estructura conceptual sobre la que luego razonará un tutor?
- Si los grafos de conocimiento aportan la estructura de dominio sobre la que razonan los agentes de IA, ¿qué ocurre con la [[trust|confianza]] y la precisión cuando el propio grafo contiene un error o una relación sesgada?
- Se describe el grafo de conocimiento como la columna vertebral estructural que habilita el diagnóstico fino y los itinerarios personalizados. En su propia [[teacher-role|docencia]] o diseño, ¿qué necesitaría que capturara un grafo de conocimiento de su materia, y qué dejaría fuera?

## Introducción

Los grafos de conocimiento aportan la columna vertebral estructural de muchos sistemas educativos inteligentes. A diferencia de las listas planas de habilidades o conceptos, los grafos de conocimiento capturan relaciones de prerrequisito, similitud y organización jerárquica, algo esencial para el [[adaptive-learning|aprendizaje adaptativo]], el [[knowledge-tracing|seguimiento del conocimiento]] y el [[student-modeling|modelado del estudiantado]].

## Cómo se usan los grafos de conocimiento en AIED

Los grafos de conocimiento son un mecanismo estructural recurrente en la [[research-methods-aied|investigación]] en AIED, y cumplen varias funciones distintas:

- Los modelos de **[[knowledge-tracing|seguimiento del conocimiento]]** usan grafos de conceptos para propagar las estimaciones de dominio del estudiantado entre habilidades relacionadas, mejorando la precisión de la predicción cuando los datos son escasos.
- Los sistemas de **[[student-modeling|modelado del estudiantado]]** aprovechan los grafos de conocimiento para representar lo que quien aprende sabe de forma semánticamente significativa, habilitando un diagnóstico fino.
- Las plataformas de **[[adaptive-learning|aprendizaje adaptativo]]** usan grafos de prerrequisitos para secuenciar el contenido y recomendar itinerarios de [[personalized-learning|aprendizaje personalizado]].
- **La elección de algoritmo sobre el grafo cambia los resultados.** En G4L, propagar el dominio a través de un Evolving Knowledge Space Graph con propagación bayesiana del conocimiento produjo un +24% de conocimiento medido (0,717 → 0,887), frente a un +5% de la Knowledge Space Theory y un +1% de la Weighted Distance Dependent Induction ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes y Kovács, 2026]]).
- Los marcos de **[[cognitive-diagnosis|diagnóstico cognitivo]]** como [[xie-hillm-cd-2026|HiLLM-CD]] construyen árboles de conceptos a partir de texto educativo usando LLM, eliminando la anotación manual.
- **Tutoría aumentada con grafos de conocimiento:** [[quantum-education-its|ITAS]] usa un grafo de conocimiento de conceptos de física cuántica (con relaciones de prerrequisito explícitas) para impulsar un sistema de tutoría multiagente, recorriendo el grafo para seleccionar los siguientes temas de material contraintuitivo.
- **Modelado de currículos y cursos:** [[coursegraph-cs-course-comparison-2026|CourseGraph]] compara estructuras de cursos de informática entre instituciones usando representaciones de grafo; los [[learnity-graphs-lifelong-learning-framework-2026|grafos Learnity]] modelan itinerarios de [[lifelong-learning|aprendizaje a lo largo de la vida]]. Un grafo de cursos también puede fundamentar la propia enseñanza: en un módulo de laboratorio de virología, el asistente respondió solo a partir de ese grafo y dirigió al estudiantado entre niveles de práctica, y la clase rediseñada superó a otra sin cambios, aunque los cuatro componentes llegaron juntos ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **Aprendizaje de relaciones de prerrequisito:** [[proprl-prerequisite-relation-learning|ProPrL]] aprende [[recommender-systems-and-learning-paths|relaciones de prerrequisito]] entre conceptos, formalizando las aristas que codifican los grafos de conocimiento.
- **El descubrimiento aprendible de prerrequisitos sustituye a las estructuras previas de los expertos.** Una síntesis de [[xu-graph-knowledge-tracing-survey-2026|Xu et al. (2026)]] halla que los rastreadores basados en grafos pueden aprender la estructura de prerrequisitos a partir de los datos de respuesta durante el entrenamiento, sustituyendo las estructuras previas elaboradas por expertos. GKT parametriza una matriz de adyacencia aprendible de extremo a extremo, SKT-L aprende los prerrequisitos mientras entrena, PKT aplica regularización L1 para recuperar grafos de prerrequisitos dispersos evaluados frente a estructuras de referencia con puntuaciones F1, y el marco bayesiano variacional de PSI-KT infiere grafos de prerrequisitos dirigidos que se alinean con los prerrequisitos anotados por personas mejor que los modelos de referencia.
- **Detección de lagunas de conocimiento:** [[knowledge-gap-detection-ai-tas|la detección de lagunas de conocimiento]] usa razonamiento basado en grafos en asistentes docentes de IA para identificar dónde carece quien aprende de conceptos fundacionales.
- **Los grafos creados por docentes pueden señalar el desajuste entre preguntas y actividades.** En una unidad de ingeniería de cuarto año, Segarra Montesinos y Smits (2026) mapearon las preguntas de chatbot de 61 estudiantes a componentes de conocimiento y las compararon con las que el material actual pretendía enseñar ([[segarra-student-misalignment-chatbot-2026|Segarra Montesinos y Smits, 2026]]). El detector basado en grafos alcanzó una F1 de 0,8583 a 0,035 segundos por consulta, y su puntuación con signo nombró prerrequisitos ausentes o contenido posterior prematuro para el seguimiento del profesorado.
- **Razonamiento [[multimodal|multimodal]] y explicable:** los [[multimodal-knowledge-graph-educational-reasoning|grafos de conocimiento multimodales]] extienden la estructura de grafo a través de las modalidades de contenido; las [[fair-explainable-edu-recommendations|recomendaciones justas y explicables]] combinan incrustaciones de grafos de conocimiento con modelado secuencial (un marco híbrido HKG-GRU).
- **Grafos con estructura instruccional para la recomendación de recursos:** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun y Song (2026)]] descomponen cada entidad de recurso didáctico en cuatro dimensiones instruccionales (contexto de enseñanza, nivel cognitivo, característica tecnológica, adaptabilidad cultural), calculan sobre esas dimensiones una similitud semántica dependiente de la persona usuaria y la fusionan con el filtrado colaborativo mediante un coeficiente sensible a la capacidad y al progreso, codificando la estructura [[pedagogy|pedagógica]] directamente en la señal de recomendación en lugar de tratar los recursos como artículos de consumo.
- **Bases de conocimiento basadas en ontologías:** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] propone una arquitectura de base de conocimiento híbrida y por capas, fundamentada en la lógica de descripción, que sustituye los modelos clásicos de ontología única de los STI por **sistemas de ontologías mapeadas**, añadiendo conocimiento procedimental (basado en reglas), probabilístico/difuso y conocimiento implícito extraído por aprendizaje automático, además de un marco de metadatos para describir, descubrir y reutilizar ontologías educativas.
- **[[scaffolding|Andamiaje]] y escritura:** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] y [[visual-query-tracer-declarative-logic-learning|el trazado visual de consultas]] aplican estructuras basadas en grafos a la redacción narrativa y al aprendizaje de la lógica declarativa.
- **Grafos literarios curados por personas, y lo que revela una auditoría:** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] representa gráficamente premisas literarias —1.455 registros de axiomas, 1.464 mapeos a 149 obras y 472 relaciones tipadas— con [[llm|modelos de lenguaje]] que proponen formulaciones candidatas que curadores humanos seleccionaron y fundamentaron. Su auditoría recalculada es tan instructiva como su estructura: todos los extremos se resuelven y no queda ningún enlace duplicado ni autorreferente, pero 1.448 de los 1.455 axiomas se mapean a exactamente una obra (por lo que la reutilización entre obras es escasa), la taxonomía de contextos no logra separar sus dos tipos de contexto y no sobrevive ningún registro de procedencia, lo que deja la instantánea incapaz de reconstruir su propia canalización. La validez estructural no es calidad interpretativa, y un grafo curado sin procedencia no puede auditarse ni actualizarse.

## Construcción de grafos de conocimiento impulsada por LLM

La investigación reciente explora el uso de [[llm|LLM]] para construir automáticamente grafos de conocimiento a partir de contenido educativo. El marco [[xie-hillm-cd-2026|HiLLM-CD]] usa canalizaciones de LLM multiagente para generar vínculos ejercicio-concepto y árboles jerárquicos de conceptos, reduciendo la dependencia de la anotación experta. Esto conecta con aplicaciones más amplias de la [[generative-ai|IA generativa]] en el diseño curricular y la organización automatizada de contenido, y con el [[rag|RAG]] (generación aumentada por recuperación), donde el conocimiento estructurado en grafo puede mejorar la calidad de la recuperación frente a la búsqueda de similitud plana.

## Relación con otros conceptos

Combinar LLM con grafos de conocimiento y computación afectiva se propone como una vía hacia tutores que sean a la vez explicables y emocionalmente atentos. [[ben-chaabene-neuro-symbolic-synergy-education-survey-2026|Ben Chaabene y Hammami (2026)]] revisaron 89 estudios sobre sinergia tecnológica, métricas de evaluación y lagunas en equidad y explicabilidad, y concluyeron que los sistemas híbridos mejoran la interpretabilidad, el compromiso y la personalización, aunque carecen de modelado metacognitivo y de referencias afectivas estandarizadas. Proponen tres métricas compuestas y recomiendan entrenamiento federado con preservación de la privacidad, además de estándares compartidos de gobernanza. La revisión ilustra las métricas con ejemplos resueltos en lugar de resultados de aprendizaje validados.

Los grafos de conocimiento conectan con el [[learning-design|diseño del aprendizaje]] (definir qué enseñar), el [[curriculum-design|diseño curricular]] (cómo secuenciarlo) y la [[learning-analytics|analítica del aprendizaje]] (extraer conclusiones de los datos de interacción del estudiantado). Son fundacionales para los sistemas de [[intelligent-tutoring|tutoría inteligente]] que necesitan representaciones estructuradas de los dominios educativos. A medida que los agentes de IA se vuelven más comunes en la educación, los grafos de conocimiento aportan la estructura de dominio sobre la que razonan los [[agentic-ai|sistemas agénticos]], un patrón que se observa en [[quantum-education-its|ITAS]] y en los asistentes docentes de detección de lagunas de conocimiento.

## Implicaciones para la práctica

**Para el profesorado**

- Pregunte para qué se usa el grafo antes de preguntar si es preciso: recomendación, secuenciación de prerrequisitos o diagnóstico. La evidencia difiere mucho según el uso, y la secuenciación de prerrequisitos es la que arroja el resultado más sólido.
- Cuando una herramienta afirme secuenciación adaptativa, pida la comparación medida con una línea base no adaptativa en lugar de una descripción de la estructura de conocimiento.
- Espere escasez en la reutilización entre obras y trate un grafo cuyas entidades se mapean una a una con fuentes individuales como un catálogo con aristas y no como un mapa integrado.

**Para quienes desarrollan**

- Trate el algoritmo de propagación como una decisión de diseño de primer orden e informe del algoritmo como parte de la intervención; la diferencia entre +24% y +5% es atribuible a él.
- Audite más allá de la resolubilidad. Compruebe si las categorías son separables y si las entidades se reutilizan entre obras, porque la limpieza estructural coexiste de forma sistemática con la delgadez instruccional.
- Valide el grafo contra resultados de aprendizaje, no contra estadísticas del grafo.

**Para quienes investigan**

- Informe los contrastes entre grafo y línea base a nivel de algoritmo. «Basado en grafos de conocimiento» no es un tratamiento; la estrategia de recorrido sí lo es.
- Informe los mapeos axioma-fuente y la separabilidad de la taxonomía junto con la precisión y la exhaustividad, ya que los fallos de auditoría aquí eran invisibles para las métricas convencionales de grafos.

## Concepciones erróneas

**«Un grafo de conocimiento es un mapa conceptual con mejores herramientas.»** La afirmación distintiva es relacional y computacional: un grafo es útil porque los prerrequisitos, la similitud y la jerarquía son lo bastante explícitos para que un algoritmo los recorra, no porque dibuje nodos conectados. La pregunta operativa que más importa es qué algoritmo de recorrido o propagación se ejecuta sobre el grafo, porque esa elección es donde reside de verdad el efecto instruccional.

**«Tener el grafo es lo que mejora los resultados.»** El algoritmo sobre el grafo cambia el resultado. En G4L, propagar el dominio a través de un Evolving Knowledge Space Graph con propagación bayesiana del conocimiento produjo un **+24% de conocimiento medido** (0,717 → 0,887), frente a un **+5%** de una comparación basada en Knowledge Space. La misma idea general de un espacio de conocimiento estructurado da un resultado materialmente distinto según el método de propagación. Comprar o construir un grafo es el comienzo del problema de diseño, no su solución.

**«Un grafo construido por LLM que pasa una auditoría estructural es un grafo validado.»** La validez estructural y la validez instruccional se separan exactamente así. La auditoría recalculada de uno de esos grafos encontró que todos los extremos se resuelven y no queda ningún enlace duplicado ni autorreferente —una estructura limpia—, pero 1.448 de sus 1.455 axiomas se mapean a exactamente una obra, así que la reutilización entre obras es escasa, su taxonomía de contextos no logra separar sus dos tipos de contexto y las afirmaciones centrales siguen sin probarse. Los enlaces muertos y los duplicados son los fallos que una auditoría automatizada detecta; la reutilización escasa y las categorías indistinguibles son los que deja pasar.
