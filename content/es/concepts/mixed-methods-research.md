---
title: Investigación con métodos mixtos
created: "2026-09-28T18:15:49-04:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
translation_of: concepts/mixed-methods-research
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

> **La investigación con métodos mixtos** — el diseño y la práctica de combinar intencionadamente líneas [[quantitative-research|cuantitativas]] y [[qualitative-research|cualitativas]] dentro de un mismo estudio, de modo que sus fortalezas se complementen y sus debilidades se compensen mutuamente. En la [[ai-education|IA en la educación]], los diseños de métodos mixtos se usan ampliamente porque los efectos de la IA son a la vez medibles ([[learning-gains|ganancias de aprendizaje]], [[student-engagement|implicación]]) y cargados de significado ([[trust|confianza]], [[agency|agencia]], identidad), y ni una encuesta ni una entrevista por sí solas capturan ambas cosas.

## Preguntas para reflexionar

- Suponga que una encuesta muestra que el estudiantado declara una alta satisfacción con una herramienta de IA, pero las puntuaciones de las pruebas no mejoran. ¿Qué número es «correcto»? Combinar líneas cuantitativas y cualitativas permite que cada una explique a la otra. ¿Cómo podría una entrevista explicar lo que los números por sí solos no pueden?
- Una visión común es que los números son objetivos y las entrevistas anecdóticas, de modo que la evidencia cuantitativa es superior. Es mejor tratar ambas como complementarias: amplitud y precisión de los números, profundidad y significado de las palabras. ¿Cuándo engaña más un número sin contexto que una entrevista?
- Un patrón de diseño (explicativo secuencial) recoge primero datos cuantitativos y luego usa entrevistas para explicar resultados sorprendentes. ¿Se le ocurre un resultado educativo que fuera desconcertante en términos numéricos hasta que los relatos cualitativos revelaron el mecanismo?
- La triangulación es el valor central: cuando líneas independientes convergen, la confianza aumenta, y cuando divergen, la discrepancia misma es informativa. ¿Ha tenido alguna vez dos fuentes de evidencia sobre lo mismo que se contradijeran, y qué aprendió del conflicto?
- Los métodos mixtos pueden capturar simultáneamente efectos (cuánta ganancia de aprendizaje) y significado (confianza, identidad, agencia), cosas que ninguna encuesta ni entrevista captura por sí sola. Si estuviera estudiando si una herramienta de IA ayuda al estudiantado, ¿qué preguntas cuantitativas y cualitativas emparejaría, y en qué orden?

## Introducción

Los diseños de métodos mixtos integran la amplitud, la precisión y la potencia causal de los métodos cuantitativos con la profundidad, el contexto y el significado de los métodos cualitativos. La propuesta de valor es la **triangulación**: cuando líneas independientes convergen en la misma conclusión, la confianza aumenta; cuando divergen, la discrepancia misma es informativa.

En 394 estudios sobre [[generative-ai|IA generativa]] en educación superior, los métodos mixtos fueron el diseño de investigación más común (213 estudios, 54%), seguidos de la investigación cuantitativa (109, 28%) y la cualitativa (72, 18%) ([[mapping-genai-higher-ed-scoping-review|Lin et al. (2026)]]).

## Patrones de diseño comunes

- **Explicativo secuencial (CUAN → cual).** Los datos cuantitativos se recogen primero y después los datos cualitativos explican o contextualizan los hallazgos cuantitativos sorprendentes o significativos. [[genai-over-reliance-learning-2026|Un estudio de método mixto sobre la IA generativa y el aprendizaje sostenible]] empareja encuestas de tres oleadas con entrevistas a docentes para explicar el patrón cuantitativo de mejora hacia la dependencia excesiva.
- **Exploratorio secuencial (CUAL → cuan).** El trabajo cualitativo construye teoría, genera hipótesis o informa el diseño de instrumentos que después se prueban cuantitativamente. [[becker-chatgpt-typology-physics-2026|Una tipología cualitativa de la adopción de ChatGPT]] produce categorías que pueden informar el diseño posterior de encuestas.
- **Exploratorio secuencial con invariancia de medición.** [[trust-calibration-genai-collaborative-regulation-2026|Bu y Li (2026)]] codifican entrevistas para identificar las cuatro dimensiones del modelo, construyen a partir de ellas un instrumento de 22 ítems y después prueban la invariancia configural, métrica y escalar entre género y área disciplinar en una muestra analítica de 642 — mostrando una línea cualitativa que alimenta un [[self-report-measures|instrumento de encuesta]] y una prueba de invariancia que confirma que los constructos se comportan igual entre grupos.
- **Convergente/paralelo.** Las líneas cuantitativa y cualitativa se ejecutan simultáneamente y se integran en el análisis. [[t2i-competence-paradox-2026|El estudio de la paradoja de la competencia]] usa grupos focales con docentes, una encuesta al estudiantado y entrevistas de seguimiento en paralelo; [[fouad-bentley-trust-utility-gap-physics-2026|el estudio de la brecha entre confianza y utilidad]] combina evidencia de encuesta y de entrevista sobre la adopción de IA por estudiantes de [[physics-education|física]].
- **Una línea cuantitativa generada por máquina.** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang et al. (2026)]] generaron la línea cuantitativa BREQ a partir de las transcripciones de entrevistas de los participantes bajo un diseño de convergencia, una vía de integración que no depende únicamente del trabajo humano. Las correlaciones entre [[llm|LLM]] y humanos oscilaron entre medias y altas (ρ = 0,5 a 0,73), los RMSE por ítem, por persona y por prueba cuantificaron la distancia respecto a las respuestas humanas, y los ítems redactados en negativo 6, 7 y 11 marcaron el beneficio de triangulación más claro, señalando dónde divergen la evidencia de entrevista y la de encuesta.

## Cómo aparecen los métodos mixtos en la investigación

- **Explicar mecanismos.** [[same-ai-different-pathways|Shen (2026)]] combina líneas para desentrañar los mecanismos del aprendizaje mediado por IA en distintos contextos de disciplina e institución, donde las diferencias cuantitativas por sí solas serían opacas.
- **Complementar los datos de resultados con la experiencia.** [[hazra-safetutors-pedagogical-safety-2026|La seguridad de los tutores de IA]] empareja indicadores cuantitativos de daño con relatos cualitativos de daño [[pedagogy|pedagógico]]; [[t2i-competence-paradox-2026|Liu et al., 2026]] empareja resultados cuantitativos de encuesta con relatos cualitativos de negociación de la identidad.
- **Integración sin agrupación.** [[wang-reflective-ai-use-engagement-programming-2026|Wang y Zhao (2026)]] coordinan una encuesta (N = 131), la codificación humana de 66 textos de Compromiso Crítico y registros de programación (N = 1.423) procedentes de muestras distintas que nunca se fusionan, asignando a la línea de trazas sin IA un papel de prueba de límites en lugar de confirmatorio — cada línea recibe una tarea inferencial distinta en vez de presentarse una al lado de la otra.
- **Diseño y evaluación.** [[genai-feedback-design-multisite-experiment|Un experimento multisitio sobre el diseño de retroalimentación con IA generativa]] combina la medición experimental de resultados con retroalimentación cualitativa de quien aprende, integrando la estimación cuantitativa del efecto con orientaciones de diseño.
- **Evidencia de proceso dentro de un gran ensayo.** [[mata-sustaining-ai-enabled-student-support-2026|Mata et al. (2026)]] emparejan la observación del sistema y conversaciones con administradores con una evaluación aleatorizada de cuatro años y 8.708 estudiantes a lo largo de ocho semestres, con potencia para detectar efectos de 0,05 desviaciones estándar, de modo que el mismo estudio explica las condiciones organizativas que sostuvieron un programa de [[conversational-ai|chatbot]] y reporta nulos estrechamente acotados en GPA y persistencia.
- Una línea también puede perder la comparación para la que se recogió. En una encuesta emparejada en tres campus, 34 miembros del personal y 234 o 235 estudiantes respondieron diez ítems paralelos, y el texto libre de 33 miembros del personal y 121 estudiantes se agrupó después en un único análisis temático. Las valoraciones podían compararse por rol; los relatos no. La divergencia entre ambos, con el personal valorando los detectores por encima del estudiantado mientras ningún rol respaldaba los detectores en su texto abierto, quedó sin interpretación posible. La integración exige que la [[qualitative-research|línea cualitativa]] lleve la variable de agrupación que compara la cuantitativa ([[roe-genai-future-feedback-student-staff-perspectives-2024|Roe et al., 2024]]).

- **Triangular un fenómeno de política.** Un estudio sobre el aplazamiento de la privacidad estudiantil en el EdTech empareja doce entrevistas semiestructuradas con una auditoría documental de 48 plataformas puntuada por dos codificadores para la fiabilidad interevaluador (κ de Cohen medio = 0,781), usando las entrevistas para explicar por qué se pospone la [[privacy|privacidad]] y la auditoría para mostrar el patrón de divulgación que produce ese aplazamiento — un diseño convergente en el que ninguna línea por sí sola podría sostener la afirmación ([[edtech-privacy-deferral-2026|Nair y Greenstadt, 2026]]).

## Fortalezas y limitaciones

- **Fortalezas:** la triangulación aumenta la confianza; amplitud cuantitativa más profundidad cualitativa; puede explicar resultados inesperados y tender puentes entre mecanismo y magnitud; produce a la vez efectos y significado; muy adecuada para fenómenos complejos y contextuales de la IA en la educación.
- **Limitaciones:** compleja, intensiva en recursos y metodológicamente exigente; la integración puede ser superficial si las líneas solo se presentan una al lado de la otra en lugar de fusionarse de verdad; sigue heredando las debilidades de cada línea (p. ej., sesgo de autoinforme en las encuestas, dependencia del investigador en las entrevistas); requiere competencia en ambas tradiciones metodológicas.
- **Un límite de agrupamiento que acota la inferencia.** [[human-ai-collaboration-academic-writing-2026|Alshehri et al. (2026)]] asignan dos clases intactas (n = 31, n = 22), de modo que con solo dos conglomerados las pruebas t reportadas ignoran el anidamiento intraclase y los modelos multinivel no son estimables, lo que hace que las pruebas de significación sean optimistas respecto a lo que el diseño puede sostener.
- **La elección del instrumento puede invertir una línea computacional.** VADER y un RoBERTa ajustado asignaron valencias opuestas a la misma publicación (0,9413 marcadamente positiva con VADER, −0,9209 con RoBERTa), así que la lectura cuantitativa de un corpus puede depender de qué clasificador se use ([[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola et al., 2026]]).

## Relación con el panorama metodológico más amplio

Los métodos mixtos se sitúan entre las tradiciones [[quantitative-research|cuantitativa]] y [[qualitative-research|cualitativa]], aprovechando las fortalezas de cada una y añadiendo la disciplina de diseño de la integración intencionada. Es una respuesta metodológica al reconocimiento de que los fenómenos de la IA en la educación son a la vez portadores de efectos y cargados de significado, y de que el campo avanza más rápido cuando se combinan amplitud y profundidad (véase [[research-methods-aied|métodos de investigación en AIED]]). Conecta con la [[educational-measurement|medición educativa]] (instrumentos cuantitativos), el [[theory-development-aied|desarrollo teórico en AIED]] (construcción cualitativa de teoría) y la [[ai-ed-evaluation|evaluación de la IA en la educación]] (integración de evidencia de resultados y de experiencia).

## Implicaciones para la práctica

Quienes investigan pueden declarar el punto de integración antes de recoger los datos, en lugar de presentar dos líneas una al lado de la otra. Leer una línea como prueba de la otra convierte el emparejamiento en repetición.

Quienes investigan pueden mantener la variable de agrupación dentro de la línea cualitativa cuando se comparan roles. Cuando el texto libre se agrupó entre personal y estudiantado, una divergencia en las valoraciones no pudo interpretarse.

Quienes dirigen programas pueden exigir que cada línea tenga una tarea inferencial distinta cuando las muestras difieren. Una encuesta, textos codificados y registros de plataforma pueden coordinarse sin agruparlos si una línea sirve de prueba de límites y otra explica un mecanismo.

Los responsables de la administración pueden presupuestar tiempo de integración y esperar competencia en ambas tradiciones. La integración es la parte costosa del diseño, y el informe superficial de líneas en paralelo es el fallo habitual.

Quienes investigan pueden informar del número de clústeres y del clasificador que hay detrás de cualquier línea computacional. Dos clases intactas hacen optimistas las pruebas de significación, y dos modelos de sentimiento asignaron una valencia opuesta a la misma publicación.

Quienes formulan políticas pueden preguntar si un instrumento se probó para la invariancia entre grupos antes de actuar sobre una comparación de grupos. Una escala construida a partir de temas de entrevista puede comprobarse para ver si mide el mismo constructo en todas partes.

## Concepciones erróneas

- **«Los métodos mixtos son una elección minoritaria en la investigación sobre IA en la educación.»** En **394 estudios sobre IA generativa en la educación superior**, los métodos mixtos fueron el **diseño de investigación más común (213 estudios, 54%)**, seguidos de los cuantitativos (109, 28%) y los cualitativos (72, 18%). El diseño dominante del campo no es el que presuponen sus debates metodológicos.
- **«La evidencia observacional y de entrevistas puede sostener una afirmación sobre un sistema.»** Emparejar la observación del sistema y las conversaciones con la [[administrator|administración]] frente a una **evaluación aleatorizada de cuatro años con 8.708 estudiantes en ocho semestres**, con potencia para detectar efectos de **0,05 desviaciones estándar**, muestra lo que la rama cualitativa no puede hacer por sí sola: detectar un efecto pequeño de forma fiable. Mezclar métodos no es una forma de transferir potencia entre ramas.
- **«La triangulación significa que dos métodos débiles producen una afirmación fuerte.»** El valor del emparejamiento es que cada rama responde a una pregunta distinta. Un diseño que ejecuta ambas y luego informa del hallazgo cualitativo como confirmación del cuantitativo no ha triangulado: ha repetido.
- **La convergencia puede ser una regla de admisión, no una narración.** [[liu-auditable-assessment-preservice-2026|Liu (2026)]] computó una prioridad de rediseño solo cuando aparecía en al menos dos de cinco fuentes independientes y en una fuente orientada a la puesta en práctica, de modo que la percepción por sí sola no podía promocionarla.
