---
title: Aprendizaje personalizado
created: "2026-09-25T04:31:17-04:00"
updated: "2026-12-25T18:20:39-05:00"
source_updated: "2026-12-21T19:21:41-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_faqs: [ai-tutor-memory]
connected_concepts: [adaptive-learning, intelligent-tutoring, student-modeling, knowledge-tracing, cognitive-diagnosis, scaffolding, student-experience, learning-analytics, formative-assessment, summative-assessment, generative-ai, edtech-platform, higher-ed, online-teaching-and-learning, recommender-systems-and-learning-paths]
connected_articles: [aybar-bellido-genai-individualization-sustainable-higher-ed-2026, bespoke-industry-personalized-lecture-videos-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, turano-ai-tutoring-not-a-monolith-2026, mishra-control-vs-agency-history-2025, khalifeh-redefining-personalized-learning-ai-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-coaching-rl-skill-development, personalized-ai-generated-videos-preference-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, graph-its-adaptive-algorithms-2026, instructor-ai-roles-chatgpt-formative-assessment-2026, marked-pedagogies-linguistic-bias-writing-feedback, alsheikh-mapping-ai-integration-higher-education-2026, riedmann-reinforcement-learning-education-review-2026, student-reception-genai-analogies-computing-2026, personalization-paradox-adaptive-learning-emotions-2026, personapath-personalized-learning-paths-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, nawarathne-genai-learning-styles-2026, beauchamp-teacher-ai-interaction-word-problems-2026, niyazova-gamified-ai-personalized-learning-meta-analysis-2026, mccarthy-blending-role-student-characteristics-blended-2026, qian-empirical-validation-generative-personalized-education-2026, nunez-one-size-not-fit-all-2026]
translation_of: concepts/personalized-learning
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **El aprendizaje personalizado**: adaptar las experiencias educativas a los [[student-modeling|perfiles individuales de quien aprende]], incluidos los conocimientos previos, el ritmo de aprendizaje, las preferencias y los estados [[affective-computing|afectivos]]. La IA permite la personalización a escala, aunque la brecha entre la *personalización del sistema* y la *personalización percibida por quien aprende* sigue siendo un reto de [[educational-measurement|medición]] abierto. Junto con el [[adaptive-learning|aprendizaje adaptativo]] y la [[intelligent-tutoring|tutoría inteligente]], es uno de los miembros del lado de la aplicación de la familia del [[student-modeling|modelado del estudiantado y la instrucción adaptativa]], que consume modelos de quien aprende para adaptar la instrucción.

## Preguntas para reflexionar

- Cuando piensa en el «aprendizaje personalizado», ¿imagina contenido ajustado al ritmo de quien aprende o a las metas que esa persona elige? Son cosas profundamente distintas (resultados uniformes por vías variadas frente a resultados diversos). ¿Cuál de las dos valora más, y por qué?
- El aprendizaje personalizado (la meta) es distinto del aprendizaje adaptativo (un mecanismo). ¿Se le ocurre alguna personalización que no implique adaptación en tiempo real, y cuenta igual como tal?
- Un sistema puede adaptarse sin que quien aprende llegue a sentirse reconocido. ¿Cuándo ha experimentado que se «personalizara para usted» sin sentirse de verdad conocido? ¿Cuál es la diferencia?
- Un ajuste que llega demasiado lejos puede mantener a [[learners|quien aprende]] dentro de bajas expectativas. ¿Cómo podría un ajuste con IA bien intencionado rebajar sin querer el techo de quien aprende?
- La personalización necesita datos detallados sobre quien aprende; la [[privacy|privacidad]] necesita minimización de datos. ¿Dónde traza la línea entre «datos suficientes para adaptarse» y «tantos que quien aprende queda expuesto»?
- ¿Qué tendría que recordar una IA sobre usted entre sesiones para personalizar de verdad su aprendizaje, y cuáles son los riesgos de que recuerde esas cosas?

## Introducción

Adaptar las experiencias educativas a los perfiles individuales de quien aprende, incluidos los [[prior-knowledge|conocimientos previos]], el ritmo de aprendizaje, las preferencias y los estados afectivos. La IA permite la personalización a escala, aunque la brecha entre la *personalización del sistema* y la *personalización percibida por quien aprende* sigue siendo un reto de medición abierto.

- **[[mishra-control-vs-agency-history-2025|Mishra et al.]]** distinguen dos formas de personalización con raíces históricas profundas: los resultados uniformes alcanzados por vías variadas (de las máquinas de [[teacher-role|enseñanza]] de Skinner a la tutoría para el dominio al estilo de Khan Academy) frente a los resultados diversos que elige quien aprende, lo que se corresponde con la tensión del campo entre el control y la [[agency|agencia]].
- **La personalización puede satisfacerse generando el material en lugar de buscarlo.** DagFlow-AI genera conjuntos de datos estadísticos sintéticos ajustados al interés declarado por quien aprende, a los objetivos de aprendizaje del curso y al nivel de destreza previsto, un triple ajuste que según los autores los conjuntos de datos reales rara vez satisfacen ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). El límite está incorporado: los datos sintéticos no pueden enseñar la recolección de datos, la medición ni el diseño de estudios, así que la herramienta complementa los datos reales en lugar de sustituirlos.

## Arquitecturas para la personalización impulsada por IA

### Memoria longitudinal (PersonaVLM → educación)

Nie et al. (2026) desarrollaron una arquitectura de memoria a largo plazo [[multimodal|IA multimodal]] (PersonaVLM) que mantiene la coherencia de la persona a lo largo de las interacciones. Trasladada a la educación, permite sistemas de tutoría que recuerdan las [[misconceptions|ideas erróneas]] de quien aprende, sus explicaciones preferidas y su historial de progreso entre sesiones, lo que aborda una carencia crítica de los tutores de [[conversational-ai|chatbot]] sin estado.

### Sustrato de personalización nativo de agentes (DeepTutor)

Zhao et al. (2026) diseñan cada función de [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]] para que comparta un sustrato de personalización común, en lugar de añadir la personalización a posteriori sobre herramientas reactivas. Esta arquitectura garantiza la coherencia entre modalidades: el mismo perfil de quien aprende impulsa la [[problem-solving|resolución de problemas]], la [[automated-question-generation|generación de preguntas]] y la escritura colaborativa.

### Personalización social multiagente (MAIC)

Yu et al. (2024) personalizan no solo el contenido, sino también el *contexto social*. Los arquetipos de compañeros de clase (el payaso de la clase, el pensador profundo, quien toma apuntes, la mente inquisitiva) crean dinámicas variadas de aprendizaje entre pares ajustadas a las necesidades individuales de quien aprende.

### AutoML para perfiles de quien aprende

La personalización es un objetivo central para mejorar la calidad educativa, pero procesar datos heterogéneos de conducta de aprendizaje procedentes de múltiples fuentes sigue siendo un reto. Un marco de búsqueda personalizada de arquitecturas cognitivas neuronales, impulsado por [[machine-learning|aprendizaje automático]] automatizado, construye perfiles de quien aprende y genera modelos de diagnóstico para perfiles heterogéneos, integrando datos multimodales para ir más allá de los resultados estáticos de examen.

Una base de conocimiento estática no puede personalizar: las ontologías evolucionan despacio y manejan mal la incertidumbre, así que la arquitectura empareja la representación con el tipo de conocimiento —declarativo con ontologías, procedimental con reglas, incierto con ontologías difusas o probabilísticas, implícito con [[learning-analytics|analítica]] y aprendizaje automático— y prefiere un sistema de ontologías pequeñas y mapeadas a un único modelo monolítico ([[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova, 2026]]).

## Relación con el aprendizaje adaptativo y la tutoría inteligente

El aprendizaje personalizado se confunde a menudo con el [[adaptive-learning|aprendizaje adaptativo]], pero no son lo mismo. El **aprendizaje adaptativo** se refiere al *mecanismo*: un sistema que ajusta el contenido, el ritmo y la dificultad en tiempo real a partir de un modelo de quien aprende. El **aprendizaje personalizado** es la *meta más amplia*: adaptar toda la experiencia de aprendizaje (contenido, itinerarios, ritmo, preferencias, metas) a una persona, de la cual la adaptación en tiempo real es solo una implementación. Los sistemas adaptativos son un *medio* para la personalización, pero esta también puede lograrse mediante perfiles estáticos de quien aprende, itinerarios basados en la elección o ajustes hechos por tutores humanos que no se adaptan en tiempo real.

Una revisión PRISMA 2020 de 22 intervenciones en educación superior sitúa el apoyo al aprendizaje personalizado y los itinerarios adaptativos entre los casos de uso dominantes de la IA, aunque la mayoría de las implementaciones mejoraron la práctica existente en lugar de transformarla ([[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh et al. (2026)]]).

La [[intelligent-tutoring|tutoría inteligente]] se sitúa en medio: los ITS son las plataformas *adaptativas* canónicas que ofrecen instrucción personalizada mediante un modelado estructurado del estudiantado, mientras que los tutores basados en [[llm|grandes modelos de lenguaje]] personalizan de forma conversacional. Los tres son los miembros del lado de la aplicación de la familia del [[student-modeling|modelado del estudiantado y la instrucción adaptativa]]: consumen las representaciones de quien aprende que producen el [[student-modeling|modelado del estudiantado]], el [[knowledge-tracing|seguimiento del conocimiento]] y el [[cognitive-diagnosis|diagnóstico cognitivo]] para decidir qué enseñar a continuación. La distinción importa para la evaluación: los estudios que etiquetan un sistema como «adaptativo», «personalizado» o «individualizado» de forma intercambiable (véase más abajo) pueden ocultar si el beneficio que se atribuye proviene de la adaptación en tiempo real, de la elección de quien aprende o del ajuste del contenido.

Una revisión sistemática de 2026 de 61 estudios de educación superior da a esa distinción un filo empírico. El control dirigido por quien aprende, es decir, que el estudiantado decidiera cuándo, qué y cómo preguntar, se codificó en 46 estudios (75,4%). Los sistemas creados a propósito o personalizados para el curso aparecieron en 10 (16,4%) y la adaptación dirigida por el sistema documentada en cinco (8,2%); el análisis de sensibilidad de la revisión dejó uno ([[aybar-bellido-genai-individualization-sustainable-higher-ed-2026|Aybar-Bellido et al., 2026]]). La mayor parte de lo que la literatura llama aprendizaje personalizado es acceso flexible a un asistente general, no un modelo de quien aprende.

Las características del estudiantado pueden moldear las preferencias de apoyo más que el emparejamiento de contenido. [[mccarthy-blending-role-student-characteristics-blended-2026|McCarthy et al. (2026)]] encuestaron a 113 estudiantes de grado australianos y entrevistaron a un subconjunto: la edad, la lengua, la matrícula y el año de estudio se asociaron con las preferencias de retroalimentación, mientras que el estudiantado valoró la enseñanza interactiva y dudó de que la IA pudiera reemplazar la retroalimentación docente. El estudiantado más joven y de primer año informó de mayor comodidad con la IA, y las preocupaciones por la dependencia excesiva y la integridad académica convivieron con una baja confianza en la retroalimentación de IA.

## Retos de medición

- **Personalización del sistema frente a personalización percibida**: un sistema puede adaptarse sin que quien aprende se sienta reconocido
- **Validez longitudinal**: los beneficios de la personalización pueden decaer si los perfiles quedan obsoletos o se sobreajustan
- **Riesgos de [[equity-in-ai-education|equidad]]**: la personalización excesiva puede dejar a quien aprende atrapado en itinerarios de bajas expectativas

- **Riesgos de sesgo**: condicionar por atributos del estudiante puede codificar estereotipos: manteniendo los ensayos constantes, la [[feedback|retroalimentación]] para el estudiantado marcado por raza, lengua o discapacidad se volvió más elogiosa y menos crítica ([[marked-pedagogies-linguistic-bias-writing-feedback|Tan, Phalen y Demszky (2026)]]).

## Personalización y evaluación

La personalización y la [[assessment|evaluación]] están estrechamente acopladas en el aprendizaje impulsado por IA. La personalización adaptativa depende de una medición [[formative-assessment|formativa]] continua de lo que sabe quien aprende (mediante el [[knowledge-tracing|seguimiento del conocimiento]], el [[student-modeling|modelado del estudiantado]] y el [[cognitive-diagnosis|diagnóstico cognitivo]]) para decidir qué adaptar después, de modo que la fiabilidad de la señal de [[assessment|evaluación]] limita directamente la calidad de la personalización. A la inversa, cuando la [[summative-assessment|evaluación sumativa]] se personaliza para cada persona, la [[bias-mitigation|equidad]] y la comparabilidad se vuelven más difíciles de establecer. Los [[research-methods-aied|métodos de investigación]] advierten contra adaptarse en exceso a señales superficiales o ruidosas: los sistemas [[adaptive-learning|adaptativos]] que miden mal a quien aprende pueden personalizar de maneras que reducen el aprendizaje en lugar de apoyarlo, y el estudiantado nativo en IA cuya [[self-assessment|autoevaluación]] no es fiable (una «línea base cognitiva ausente») es más difícil de modelar con precisión.

## La personalización en la era de la IA

El estudiantado de MBA no se implica de forma uniforme con la IA generativa, y tres perfiles se separan por expectativa de rendimiento, edad e índice de integración. [[nunez-one-size-not-fit-all-2026|Nunez et al. (2026)]] encuestaron a 252 estudiantes de MBA en una escuela de negocios peruana y usaron agrupamiento con TPACK y UTAUT como marco combinado. Los exploradores eran más jóvenes y experimentaban ampliamente sin formación; los moderados preferían rutas estructuradas; los escépticos eran mayores, estaban formados y esperaban pruebas. La influencia social y las condiciones facilitadoras no separaron a los grupos. Un solo programa y el autoinforme limitan la generalización.

La evidencia más sólida de que esta preocupación no es hipotética procede de un [[personalization-paradox-adaptive-learning-emotions-2026|estudio longitudinal de tres oleadas con 486 estudiantes universitarios chinos (Li, Lin y Qiu, 2026)]]. Encontró que cuanto más personalizado percibía el estudiantado su entorno adaptativo con IA, *menor* era su [[self-regulated-learning|aprendizaje autorregulado]]. El estudio denomina a esto la «paradoja de la personalización». Los cambios en las emociones académicas concentraron la mayor parte del efecto: encontrarse con el entorno adaptativo predecía menos disfrute y más [[anxiety-and-stress|ansiedad]] y aburrimiento, y esos cambios emocionales explicaban en conjunto alrededor de la mitad de la asociación entre personalización y menor autorregulación. La [[ai-literacy|alfabetización en IA]] amortiguó el daño, ya que debilitó la asociación emocional negativa hasta hacerla no significativa en niveles altos de alfabetización. La personalización parece, por tanto, comprar un ajuste adaptativo a costa de la actividad [[regulation|regulatoria]] de quien aprende, y el estudio señala la experiencia emocional, y no solo la [[cognitive-load-theory|carga cognitiva]], como el canal por el que se paga ese coste.

Donde el diagnóstico que hay detrás de una ruta está validado, la personalización compensa reduciendo la carga más que cubriendo más: la remediación por el camino más corto promedió 3,82 pasos y recortó el tiempo de estudio un 22,0% (57,6 frente a 73,8 minutos), y la carga cognitiva concentró el 53,7% del efecto en el postest ([[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng y Huang, 2026]]).

La evidencia sobre la propia herramienta también puede ser negativa a pequeña escala: en un ensayo de cinco días sobre fracciones en [[primary-education|primaria]] (n final = 22), el grupo de práctica habitual mostró mejoras de comprensión significativamente mayores que el grupo de Mathbot adaptativo con IA, y los autores señalan confusión de nivel de curso, adivinación y coste de licencia como límites: la etiqueta «adaptativo» no conlleva ningún efecto ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman (2024)]]).

El [[reinforcement-learning|aprendizaje por refuerzo]] es un mecanismo distinto de personalización, y [[riedmann-reinforcement-learning-education-review-2026|Riedmann, Schaper y Lugrin (2025)]] trazan su historial empírico: su revisión [[meta-analysis-systematic-review|PRISMA]] de 89 estudios sobre el aprendizaje por refuerzo en educación encuentra que la personalización con esta técnica se concentra en la [[higher-ed|educación superior]] y en la [[math-education|educación matemática]], y que la adaptación se implementa sobre todo como programación de contenidos (n = 53) o como personalización relacionada con la orientación, por ejemplo pistas y retroalimentación (n = 36). Informan de que las políticas de aprendizaje por refuerzo superan a las líneas base no adaptativas con más frecuencia en la adaptación relacionada con la orientación y en las variables [[affective-computing|afectivas]] (el 63% de los estudios analizados), y que la ganancia de aprendizaje, en especial la ganancia de aprendizaje normalizada, fue la fuente de recompensa más eficaz: una orientación práctica para diseñar señales de recompensa que personalicen hacia el aprendizaje genuino y no hacia la [[student-engagement|implicación]].

[[ai-coaching-rl-skill-development|Wang et al. (2026)]] muestran que el objetivo de recompensa es en sí mismo una elección de personalización: un entrenador de aprendizaje por refuerzo entrenado con la competencia independiente de quien aprende recortó el tiempo de vuelta un 27,9% (p = 0,005) donde el desvanecimiento basado en reglas no produjo ningún cambio fiable, y los autores sostienen que los agentes de programación optimizados para el rendimiento en la tarea no aportan ningún incentivo respecto a lo que la persona retiene.

Bernstein y Sibia (2026) afinan una distinción entre la personalización por interés y la personalización por pericia: las [[metaphors-and-analogies|analogías]] de [[generative-ai|IA generativa]] ajustadas al interés se percibieron como más atractivas y memorables, pero no de forma uniformemente más fiable, y parte del estudiantado prefirió la explicación técnica genérica incluso cuando la analogía coincidía con el interés declarado, por autosuficiencia y completitud ([[student-reception-genai-analogies-computing-2026|Bernstein et al., 2026]]). Su recomendación de diseño es personalizar a través de la estructura del dominio de origen y preguntar al estudiantado qué sabe ya, y no solo qué le interesa, puesto que la familiaridad con un dominio de origen es lo que permite a quien aprende inspeccionar la analogía, y dar a quien aprende control sobre la personalización mediante un menú de analogías, la opción de activarla o la oferta conjunta de versiones genéricas y personalizadas. Sidorkin (2026) documenta otro emparejamiento en el nivel de los materiales del curso y no de las explicaciones individuales: las lecturas semanales generadas a demanda para un curso de posgrado de liderazgo educativo se ajustaron a la vez por interés (sector, papel profesional, ejemplos locales) y por nivel de comprensión (ritmo, definiciones, profundidad), y los registros resultantes compartían una columna vertebral común (similitud coseno TF-IDF de 0,50 a 0,61), lo que él interpreta como una plantilla con controles ajustables y no como una reescritura completa por persona. Las lecturas generadas muestran que el ajuste era estructural pero desigual en intensidad: los marcadores de ajuste en el nivel de artefacto promediaron 52,24 por cada 10.000 palabras y oscilaron entre 38,74 y 74,29 en los distintos registros, mientras que las indicaciones orientadas a la comprensión produjeron entre 3,4 y 8,7 veces más [[scaffolding|andamiaje]] definicional que el texto explicativo de referencia.

Una tercera dimensión de la personalización es la *meta*, y es la entrada que peor manejan los planificadores de IA. [[personapath-personalized-learning-paths-2026|Liu et al. (2026)]] emparejaron 2.000 personas sintéticas de estudiantes con un grafo de prerrequisitos de 347 libros de texto y 4.092 conceptos, y pidieron a diez LLM que planificaran, paso a paso, qué conocimiento debería estudiar quien aprende para alcanzar una unidad objetivo declarada. Los modelos produjeron currículos estructuralmente sólidos (DeepSeek-V3.1 alcanzó un 90,9% en validez de prerrequisitos y de [[hallucination-risk|alucinación]]), pero no lograron adaptarlos a quien aprende: la adaptabilidad se quedó en un máximo del 44,7%, la tasa de aprobación final de DeepSeek-V3.1 fue del 29,5% en educación básica y del 14,6% en educación superior, y eliminar el campo de dominio de la persona costó hasta 26,1 puntos porcentuales de adaptabilidad, mientras que dejó la validez casi intacta. Generar todo el itinerario de una sola vez en lugar de hacerlo de forma interactiva elevó la validez hasta 30,8 puntos, pero recortó la adaptabilidad en 28,8. La afirmación «personalizado» es una afirmación sobre la respuesta al estado de quien aprende, y la variable de estado es justamente la parte de la que estos planificadores pueden prescindir con más facilidad: una réplica computacional de la preocupación de medición anterior.

Una cuarta dimensión es el *público destinatario* y no la persona que aprende: [[bespoke-industry-personalized-lecture-videos-2026|Bespoke]] regenera una clase existente para un grupo profesional concreto (sanidad, finanzas o energía), y sus evaluadores expertos puntuaron las versiones enmarcadas por sector 0,32 puntos más alto en profundidad de personalización (3,97 frente a 3,65), mientras que la calibración al público se quedó atrás (3,52). Ajustar para un grupo y no para una persona es una forma más barata y más manejable de personalización, pero la [[rubrics|rúbrica]] que la midió evaluaba el ajuste juzgado, no los resultados de aprendizaje.

La personalización puede superar a un presentador humano: en un curso en línea grande (493 encuestados), el estudiantado clasificó los vídeos personalizados generados por IA por encima de los grabados por personas sin personalizar (rango medio 2,26 frente a 2,69) y el 88,4% situó algún vídeo personalizado en primer lugar, frente al 73,8% de los grabados por personas ([[personalized-ai-generated-videos-preference-2026|Tomlinson et al. (2026)]]).

La personalización también puede reunir las tres variables de quien aprende en un único flujo de trabajo en una plataforma real de segundas lenguas: [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi et al. (2026)]] combinan modelos de preferencia, competencia e implicación sobre registros de NedBox de 7.346 personas que aprenden. Ordenan los materiales con el recomendador ligero EASE (AUROC 0,955), reordenan los 10 primeros según las estimaciones de competencia de DeepIRT (mejor MCC 0,34) y filtran los ítems que un bosque de supervivencia marca como de alto riesgo de abandono (índice C 0,662). La dificultad de entrada de cada persona se fija en el nivel cuya probabilidad prevista de respuesta correcta se sitúa más cerca de 0,75.

La preferencia que lee un sistema de personalización puede ser una que él mismo produjo. En dos experimentos de laboratorio con 61 estudiantes de [[engineering-education|ingeniería]], la preferencia por recomendaciones similares siguió lo que se les había servido: mediana de 4,5 en la cohorte sin optimización por exactitud frente a 6,0 en las dos cohortes ordenadas por exactitud. Formular la pregunta sobre la preferencia antes y no después de la tarea también la movió, 3,0 frente a 6,0 en cohortes de 15 y 16. Un [[recommender-systems-and-learning-paths|sistema de recomendación]] que se adapta a la preferencia declarada se ajusta en parte a la exposición que él mismo creó ([[songer-choice-diversity-educational-recommender-systems-2024|Songer y Yamamoto, 2024]]).

**La IA generativa reabre la cuestión de los estilos de aprendizaje sin zanjarla.** [[nawarathne-genai-learning-styles-2026|Nawarathne, Haddela y Kodagoda (2026)]] revisaron 41 estudios que mapeaban la IA generativa sobre VARK, Kolb, Felder-Silverman y Honey y Mumford, y encontraron que el valor reside en la flexibilidad multimodal —el mismo contenido en varios formatos a la vez— y no en ajustarse a una preferencia de estilo fija. La revisión recoge además la crítica de larga data de que las teorías de los estilos de aprendizaje carecen de evidencia empírica sólida.
## La solidez de la evidencia

Un sistema de evaluación generativo ajustado con fine-tuning puede seguir de cerca la puntuación experta y elevar los resultados de aprendizaje personalizado. [[qian-empirical-validation-generative-personalized-education-2026|Qian et al. (2026)]] probaron un marco de cinco capas en cursos introductorios de Python con 449 estudiantes de grado, ajustando ChatGLM3-6B con retroalimentación curada y emparejando el seguimiento del conocimiento con un grafo de conocimiento de dominio. La puntuación automatizada siguió de cerca el consenso experto, el estudiantado de la condición personalizada superó a los controles en el postest y la ablación atribuyó la mayor parte al grafo de conocimiento. Las ganancias se dieron en una lengua y un contexto introductorio de 12 semanas, y la alucinación siguió en el 4,7%.

El único cálculo agrupado disponible aquí procede de un [[meta-analysis-systematic-review|metaanálisis]] de cuatro estudios controlados con 420 estudiantes, todos en educación superior de informática e ingeniería ([[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor y García Ortiz, 2026]]). El efecto agrupado de efectos aleatorios es grande, *g* = 1,01 (IC del 95%: 0,33-1,68), y esa cifra debe leerse como una advertencia y no como un titular. Con cuatro estudios, el ajuste de Hartung-Knapp amplía el intervalo a -0,10 a 2,11 (*p* = 0,063), que incluye la ausencia de efecto.

La heterogeneidad es grave: *Q*(3) = 25,20, I² = 88,8%, τ² = 0,41. El intervalo de predicción del 95%, -0,42 a 2,43, significa que una nueva implementación podría producir plausiblemente un resultado nulo o negativo. Dos de los cuatro estudios presentaban un riesgo grave de sesgo y concentraban el 53% del peso. El sesgo de publicación no pudo evaluarse, porque las pruebas habituales necesitan al menos diez estudios.

La certeza GRADE se calificó como muy baja. La lectura honesta es que la estimación puntual es grande y el intervalo demasiado incierto para actuar sobre él. El resultado agrupado era el rendimiento académico en cursos de informática e ingeniería, no el aprendizaje en sentido amplio. Las afirmaciones de que la personalización con IA funciona deberían llevar ese calificativo, ya que esta es la base más delgada sobre la que se apoya la evidencia.

La base no son solo cuatro estudios, y ampliarla no estrecha la estimación: una síntesis de 81 estudios sobre entornos de IA gamificados en escuelas ([[niyazova-gamified-ai-personalized-learning-meta-analysis-2026|Niyazova et al., 2026]]) se agrupó en DME 1,01 con I² = 95,8%, mientras que los estudios de alta calidad se agruparon por debajo de los de calidad moderada. Los estudios publicados desde 2024 se agruparon por encima de los anteriores (1,33 frente a 0,59).

## Micropersonalización condicionada por prompts

[[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu, Kakar y Goel (2026)]] muestran que la brecha entre la personalización del sistema y la percibida puede abordarse en el nivel de la respuesta. Su marco para el tutor [[llm|grandes modelos de lenguaje]]/[[rag]] Jill Watson combina preferencias elegidas por quien aprende (abstracción, verbosidad, percepción, procesamiento, comprensión) con la demanda cognitiva inferida por el sistema ([[bloom-taxonomy|taxonomía de Bloom]]) para producir 96 microperfiles adaptados en cada interacción mediante el [[prompt-engineering|condicionamiento estructurado de prompts]], sin reentrenamiento ni autoría [[discipline-specific-aied|específica de la disciplina]]. Es un híbrido de [[adaptive-learning|adaptabilidad]] (selección de preferencias por quien aprende) y adaptatividad (evaluación cognitiva impulsada por el sistema), y muestra que la personalización de *cómo* se presenta el contenido puede ser a la vez escalable y perceptible para quien aprende.

**Lo que el estudiantado valora es el referente, no el tema.** Siete docentes reescribieron 144 problemas de Illustrative Mathematics con ChatGPT-4.0, y 534 estudiantes valoraron 53 de ellos en interés y cercanía en una escala de 1 a 5, con una media de 2,51 (DE = 1,26) ([[beauchamp-teacher-ai-interaction-word-problems-2026|Beauchamp et al., 2026]]). Las diferencias entre docentes abarcaron aproximadamente ±0,2, alrededor de un sexto de una desviación estándar. Como el estudiantado eligió uno de tres temas preseleccionados por el docente en cada tarea, un menú de temas limita hasta qué punto puede sentirse personal un problema individual.

## Ambigüedad terminológica

Un problema recurrente es que el «aprendizaje personalizado» es un término paraguas amplio y definido de forma laxa. Las revisiones sistemáticas ([[khalifeh-redefining-personalized-learning-ai-2026|Khalifeh et al., 2026]]) encuentran que el [[adaptive-learning|aprendizaje adaptativo]], la instrucción individualizada, el aprendizaje a medida y el aprendizaje personalizado se usan de forma intercambiable, sin una definición aceptada universalmente: una fuente de ambigüedad conceptual que complica la síntesis de la investigación y la práctica basada en la evidencia. El campo reclama cada vez más un marco y una definición unificados para que «personalizado» denote una afirmación precisa y respaldada por evidencia y no una etiqueta vaga (un punto que refuerza la [[limitations-in-aied-research|crítica del uso débil de constructos]]).

## Implicaciones para la práctica

**Para el profesorado**

- Pregunte qué se adapta antes de creer la palabra «personalizado»: el contenido, la secuencia, el ritmo, el afecto o la presentación. Distintas adaptaciones conllevan distinta evidencia, y solo algunas tienen resultados de aprendizaje asociados.
- Prefiera los sistemas que acortan el camino a los que añaden contenido. El beneficio medido en el estudio de remediación fue un 22% menos de tiempo de estudio, no más cobertura.
- Mantenga como trabajo real las partes de la disciplina que un conjunto de datos generado no puede aportar —recolección de datos, medición, diseño de estudios— y deje que la personalización opere sobre la práctica que las rodea.

**Para quienes desarrollan**

- Informe resultados de aprendizaje, no solo implicación y afecto. El hallazgo de la revisión de que la ganancia de aprendizaje es la medida menos declarada describe lo que el campo está entregando actualmente, no una plantilla que copiar.
- Distinga la calidad de la generación de la calidad de la adaptación en su propia evaluación, e informe idealmente ambas por separado, porque una validez de prerrequisitos sólida puede coexistir con una adaptatividad por debajo del 50%.
- Trate el objetivo de recompensa como una elección de personalización en sí misma: un entrenador de RL entrenado sobre la competencia independiente de quien aprende recortó el tiempo por vuelta un 27,9% (p = 0,005), mientras que el desvanecimiento basado en reglas no produjo ningún cambio fiable.

**Para quienes investigan**

- Deje de confundir personalización con adaptación en los constructos que mide, y diga explícitamente qué mecanismo produjo el efecto.
- Informe la ganancia de aprendizaje normalizada como resultado primario; su escasez en la literatura es una brecha que cerrar y no una convención que heredar.

## Concepciones erróneas comunes

**«El aprendizaje personalizado y el aprendizaje adaptativo son lo mismo.»** Los sistemas adaptativos son un *medio* hacia la personalización, no su definición. La personalización se puede lograr igualmente con perfiles estáticos de quien aprende, con itinerarios de elección o con el ajuste por parte de una persona tutora que nunca adapta en tiempo real. Tratar ambos como sinónimos hace que una [[k-12|escuela]] que ofrece una rica elección a quien aprende pero ningún motor adaptativo parezca no personalizada, y que un ejercicio de práctica muy adaptativo parezca más centrado en quien aprende de lo que es.

**«La personalización rinde por cubrir más terreno.»** Donde el diagnóstico que hay detrás de un itinerario se valida de verdad, rinde por *bajar la carga y no por la cobertura*: la remediación por el camino más corto promedió 3,82 pasos y recortó el tiempo de estudio un 22,0% (57,6 frente a 73,8 minutos), con la carga cognitiva cargando con el efecto. El beneficio son menos pasos innecesarios, no más contenido por hora.

**«Un modelo que puede generar un [[curriculum-design|currículo]] coherente puede personalizarlo.»** Generar y adaptar son capacidades distintas, y la brecha entre ambas es grande. Los modelos que generan currículos produjeron resultados estructuralmente sólidos —DeepSeek-V3.1 alcanzó un 90,9% en validez de prerrequisitos y alucinaciones— mientras que la adaptatividad se quedó en un máximo del 44,7%, con una tasa de aprobación final del 29,5% en la condición básica. La validez de prerrequisitos no es personalización.

**«Generar el material elimina la restricción que impone el contenido real.»** La generación relaja una restricción y no puede relajar otras. [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]] genera conjuntos de datos estadísticos sintéticos ajustados al interés declarado por quien aprende, a los objetivos del curso y al nivel de destreza previsto —un triple ajuste que los conjuntos de datos reales rara vez satisfacen—, pero sus autores señalan el límite con claridad: los datos sintéticos no pueden enseñar la recolección de datos, la medición ni el diseño de estudios, así que la herramienta complementa los datos reales en lugar de sustituirlos.

**«Las [[learning-gains|ganancias de aprendizaje]] declaradas son lo que valida estos sistemas.»** En los estudios sobre RL y personalización revisados aquí, las políticas superaron a las líneas base no adaptativas sobre todo en adaptación relacionada con la orientación y en variables afectivas (63% de los estudios probados), mientras que la ganancia de aprendizaje —especialmente la ganancia de aprendizaje normalizada— fue el resultado *menos* declarado. Una literatura que informa mucho más de la implicación y el afecto que del aprendizaje no es evidencia de que el aprendizaje domine.
