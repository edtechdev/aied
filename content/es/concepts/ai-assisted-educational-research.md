---
title: Investigación educativa asistida por IA
created: "2026-10-05T12:43:08-04:00"
updated: "2026-12-28T08:02:50-05:00"
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
translation_of: concepts/ai-assisted-educational-research
source_updated: "2026-12-26T06:40:00-05:00"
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
    date: "2026-10-05"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-28"
    agent: hermes-agent
connected_resources: [learning-design-wiki]
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Investigación educativa asistida por IA** — el uso de herramientas de IA para apoyar cualquier etapa de la labor académica educativa, incluida la búsqueda de fuentes, la revisión de registros, la interpretación de datos y la preparación de un artículo. También examina qué hacen estas herramientas con la credibilidad y la autoría del conocimiento resultante.

> **Síntesis:** La investigación educativa asistida por IA es el uso de la IA como instrumento del propio trabajo académico de la disciplina: buscar y recuperar bibliografía, cribar registros para revisiones, codificar datos cualitativos, analizar datos, redactar y editar manuscritos, y la reflexión que pregunta qué hacen esas herramientas con el conocimiento producido. Es distinta de la investigación *sobre* la [[ai-education|IA en la educación]]: los diseños empleados para estudiar si la IA ayuda a quien aprende pertenecen a los [[research-methods-aied|métodos de investigación en AIEd]], la valoración de los sistemas de IA pertenece a la [[ai-ed-evaluation|evaluación de la IA en educación]], y la lectura de un único estudio de AIED pertenece a la [[interpreting-and-applying-aied-research|interpretación y aplicación de la investigación en AIEd]]. El tema es el propio flujo de trabajo de quien investiga y la indagación de quien investiga y a la vez ejerce la docencia —la erudición de la enseñanza y el aprendizaje y la investigación en el aula— y las implicaciones epistémicas cuando la automatización entra en cualquiera de las dos. Su evidencia es escasa y reciente: una propuesta de marco, el relato reflexivo de un equipo de revisión, un pequeño estudio de grupo focal, dos estudios bibliométricos, un informe de taller y estudios de caso de un único investigador. Describe una dirección de viaje más que una práctica establecida, y la rama de la investigación del profesorado es la más débil de todas.

## Preguntas para reflexionar

- ¿Quién cuenta como investigador aquí: el académico financiado, el estudiante de posgrado, el docente que estudia su propia aula? ¿A cuál de ellos describe realmente la evidencia?
- Una criba de IA excluyó un estudio de su revisión. ¿Quién rinde cuentas por esa decisión: el proveedor, la herramienta, el protocolo o usted?
- Cuando un modelo resume fuentes que no ha leído, ¿qué parte del trabajo académico ha dejado de hacer?
- Un estudiante simulado puede poner a prueba a un tutor a través de muchos perfiles. ¿Qué comprobaría antes de creer su veredicto sobre estudiantes reales?
- La indagación del profesorado suele ser local y pequeña. ¿Debería su evidencia cumplir el umbral de un ensayo financiado, o ponderarse de otro modo porque el contexto es lo esencial?
- Si la IA ayudó a redactar un artículo, ¿qué debería decirse a los lectores y dónde debería figurar esa [[ai-use-disclosure|declaración]]?

## Introducción

La investigación educativa asistida por IA es la disciplina volviendo las herramientas de IA hacia su propio trabajo. El objeto de estudio no es un estudiante que usa un [[intelligent-tutoring|tutor de IA]], sino un investigador que usa un modelo para buscar, cribar, extraer, codificar, analizar o escribir. Lo que cambia es el flujo de trabajo de quien investiga y, más silenciosamente, los criterios por los que su producción cuenta como evidencia.

El foco no es deliberadamente la investigación *sobre* la IA en la educación. Las preguntas sobre si un tutor de IA mejora el aprendizaje las abordan los [[research-methods-aied|métodos de investigación en AIEd]], la valoración de los sistemas de IA en la [[ai-ed-evaluation|evaluación de la IA en educación]], y la lectura cautelosa de un único estudio según la [[interpreting-and-applying-aied-research|interpretación y aplicación de la investigación en AIEd]] y las [[limitations-in-aied-research|limitaciones de la investigación en AIEd]]. Las dos literaturas se confunden a menudo, y las afirmaciones sobre herramientas de la segunda se toman prestadas con frecuencia para respaldar la primera.

El alcance va de la búsqueda bibliográfica a la criba, la codificación, el análisis y la escritura, e incluye la reflexión epistemológica que pregunta qué hace la automatización con el conocimiento que produce una disciplina. Incluye también la investigación del profesorado: la erudición de la enseñanza y el aprendizaje y la indagación en el aula, donde un [[teacher-role|docente]] estudia su propia práctica. Esa rama es la parte más débil de la evidencia, y la laguna se declara abiertamente en lugar de disimularse.

## Cómo entra la IA en el flujo de trabajo de la investigación

Los relatos de uso son más consistentes que la evidencia de efecto. [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai y Chan (2026)]] entrevistaron a 28 [[graduate-education|estudiantes de posgrado]] de investigación en siete grupos focales de una institución y encontraron que 27 de los 28 usaban [[generative-ai|IA generativa]] en algún punto de su investigación: ideación, [[meta-analysis-systematic-review|revisión de la literatura]], explicación, procesamiento de datos, programación, [[writing-education|escritura académica]], edición y traducción.

Sus participantes estaban calibrados y no eran crédulos. Emparejaban las herramientas con las tareas según los riesgos percibidos y las exigencias intelectuales, usaban la IA con más intensidad en el trabajo procedimental de bajo riesgo y se mantenían cautelosos allí donde la contribución académica era central. Además mantenían la [[human-in-the-loop-ai|supervisión humana]] en todo momento, tratando el modelo como un asistente que podía ser «engañoso» o «totalmente erróneo».

El hallazgo sobre [[educational-policy-ai|políticas]] es el práctico. La orientación institucional existente abordaba la enseñanza, el aprendizaje y la evaluación, y los participantes la percibían como abstracta y desalineada con la práctica investigadora. Los autores proponen directrices orientadas a quienes investigan, construidas sobre un marco de [[ai-literacy|alfabetización en IA]] de cuatro dimensiones, como andamiaje de desarrollo y no como reglamento.

El estudio abarca una única institución, un grupo autoseleccionado de 28 y relatos [[self-report-measures|autoinformados]]; es posible que el estudiantado haya infrainformado su uso por razones de [[academic-integrity|integridad]]. Describe cómo usa estas herramientas un grupo capacitado, no lo que produce ese uso.

**Evidencia de encuesta específica de cada fase en universidades públicas nigerianas.** [[okon-ai-tools-research-productivity-nigeria-2026|Okon et al. (2026)]] encuestaron a estudiantes de posgrado de universidades públicas de Nigeria sobre el uso de IA en la preparación, el análisis y la difusión de la investigación. Las tres fases se correlacionaron con la productividad autoinformada, pero solo las herramientas de la fase de difusión mantuvieron una asociación única; el estudio mide el progreso percibido y no la producción verificada.

**Evidencia de encuesta nacional sobre la producción.** [[zhao-ai-research-productivity-graduate-2026|Zhao, Zhou y Zhang (2026)]] analizaron a 89.158 estudiantes de máster chinos y encontraron que, tras el ajuste, quienes usaban IA tenían alrededor de un 12% más de publicaciones esperadas. La asociación operaba principalmente a través de la participación en proyectos de investigación y no del crecimiento percibido de la capacidad, cuyo componente indirecto equivalía a aproximadamente una decimocuarta parte del correspondiente al proyecto. Como el diseño es transversal y la capacidad es autoinformada, el patrón describe quién publica junto al uso de IA y no qué produce ese uso.

## Búsqueda y recuperación de literatura

Un informe de taller traza una agenda en lugar de medirla. El Taller CHIIR 2026 sobre IA generativa y búsqueda académica reunió a investigadores en interacción humano-información y recuperación, y su informe describe sistemas construidos para la recuperación de documentos que ahora resumen, recomiendan, sintetizan y conversan —desestabilizando el supuesto de que el sistema localiza las fuentes mientras la interpretación permanece en el usuario.

La comparación empírica acompaña ahora a la agenda. [[chandler-genai-literature-search-tools-scholarly-2026|Chandler et al. (2026)]] compararon 800 resultados mejor clasificados de cinco herramientas de búsqueda de IA generativa y cinco bases de datos tradicionales en cuatro temas de educación superior. Las herramientas de IA generativa devolvieron afiliaciones de primer autor sustancialmente más diversas geográficamente, sin una ventaja de género consistente; ambos tipos favorecieron el trabajo muy citado y de alto impacto, mientras que las herramientas vinculadas a editoriales se concentraron en revistas de Web of Science. Las diferencias entre plataformas individuales superaron a las diferencias entre categorías.

Una charla relámpago puso a prueba cómo los modelos reconstruyen a los académicos. Frente a la verdad de referencia de OpenAlex y Google Scholar para 1.596 autores semilla de 10 disciplinas y 8 regiones globales, los investigadores altamente citados se reconstruyeron aproximadamente al doble de la tasa de sus pares menos citados, probando DeepSeek R1, Llama 4 Scout y Mixtral 8×7B.

Un [[librarians|bibliotecario]] informó de una «brecha de [[trust|confianza]]»: el estudiantado solía confiar en exceso en la búsqueda generativa mientras el profesorado desconfiaba de ella, y los talleres de una sola sesión se juzgaban insuficientes para una alfabetización duradera. El hilo de diseño al que los participantes volvían más era la «fricción»: mantener a los usuarios implicados en el trabajo crítico, a veces incómodo, del que surge el aprendizaje.

El informe abarca un único evento autoseleccionado y en gran medida recoge opiniones, principios de diseño y preguntas de investigación. Sus cifras pertenecen a charlas individuales y no al taller, y nada en él muestra que la búsqueda académica con IA mejore o perjudique el aprendizaje.

## Automatización de la criba y de las revisiones sistemáticas

Las revisiones sistemáticas son donde la automatización ha avanzado más y donde se muestran sus límites. [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] reflexionan sobre la revisión de un equipo interdisciplinario y señalan que la automatización redujo la carga procedimental sobre todo en la criba de resúmenes —herramientas como ASReview, SWIFT-Review, Covidence, AIScreenR y MetaMate— mientras que la extracción de datos, la conciliación y la síntesis permanecieron en manos de los revisores humanos. La tutoría y el debate entre pares funcionaron como infraestructura metodológica, no como cortesía.

Su conclusión es una división del trabajo y no un traspaso: asignar la automatización a la carga procedimental, verificar cada resultado y mantener humanas las decisiones interpretativas. El relato es la reflexión de un único equipo sin condición de comparación, de modo que sus estrategias se describen en lugar de ponerse a prueba.

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta y Lin (2026)]] cuantifican el problema de notificación en 888 artículos sobre automatización de revisiones que contienen 14.726 elementos de anotación. Desde 2023, el 38,0% de los artículos sobre software y productos no reportó ninguna evaluación, frente al 9,3% de los artículos sobre [[llm|LLM]]. En la criba y la selección, los artículos sobre software promediaron 3,2 elementos de evaluación sustantivos con un 39,3% que no reportó ninguno, y los artículos sobre LLM promediaron 7,3 elementos con una tasa de ausencia de evaluación del 3,8%.

Una valoración favorable no implicaba idoneidad para la delegación. Entre 118 artículos sobre LLM con evaluaciones solo positivas, el 52% seguía reportando al menos una preocupación de que el flujo de trabajo quedaba por debajo del umbral exigido para su función. El acceso a los modelos era abrumadoramente propietario: el 84,1% del uso de LLM dependía de sistemas propietarios o alojados, el 11,0% era mixto y solo el 4,9% era de pesos abiertos.

A partir de estos patrones los autores derivan PRISMA-LLM, un marco de tres capas cuyos cinco niveles de implementación son niveles de divulgación y no niveles de riesgo. Es una propuesta ofrecida para su puesta a prueba, no una extensión oficial respaldada por el Comité Ejecutivo de PRISMA. El silencio a nivel de artículo, advierten, no es prueba de que falte la validación: puede residir en un informe de producto, un protocolo o un repositorio.

**Una mirada regulatoria a la misma automatización.** [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang y Maeda (2026)]] no preguntan qué hace la IA generativa en una revisión, sino quién regula el trabajo. Al tratar una revisión sistemática como un sistema de aprendizaje regulado, asignan las actividades de la revisión a la previsión, el desempeño y la reflexión, y después distinguen tres roles: la IA generativa como ejecutora delegada dentro de estructuras definidas por personas, como influencia correguladora en las decisiones de quien revisa y como socia en la regulación socialmente compartida. Al aplicar el marco a 60 síntesis de evidencia asistidas por IA generativa, encontraron un uso declarado abrumadoramente en el rol de ejecutora, con corregulación episódica y poca evidencia de regulación compartida. Esto es coherente con el patrón a nivel de herramienta descrito antes, donde la automatización se concentra en la criba y la extracción, y añade un diagnóstico: un paso puede ser procedimentalmente útil y dejar intactos el monitoreo, el juicio y la adaptación de quien revisa.

## Codificación y análisis cualitativos

El análisis cualitativo es la etapa en la que la interpretación es el producto, lo que hace más difícil defender la delegación. [[qualitative-research|Investigación cualitativa]] reúne la evidencia sobre la codificación asistida por IA, incluidos estudios que muestran que el acuerdo humano-modelo no es lo mismo que la calidad de la codificación y que los errores pueden propagarse en cascada a través del análisis temporal. Esa literatura trata el modelo como una ayuda de escalado cuyos resultados exigen verificación contra el juicio humano.

La codificación automatizada de SRL no es un sustituto de propósito general. [[ren-automated-coding-self-regulated-learning-2026|Ren et al. (2026)]] probaron tres LLM con 600 verbalizaciones de pensamiento en voz alta de tareas universitarias de matemáticas y biología en seis códigos de SRL y seis condiciones de prompt. La precisión fue mayor en matemáticas que en biología, Claude 3.5 Sonnet superó a GPT-4o y Gemini 1.5 Pro, el prompting con pocos ejemplos ayudó a un código de monitorización pero perjudicó al establecimiento de submetas, y el contexto de tarea o curso no añadió ninguna mejora significativa.

[[ai-methodologies-science-education-research-2026|Martin et al. (2026)]] describen directamente el cambio de rol. A medida que se aplican modelos de codificación automatizada, quien investiga pasa de codificar datos de estudiantes a validar los resultados del modelo; cuando los modelos no supervisados agrupan el razonamiento, el algoritmo realiza el análisis exploratorio inicial. Quienes investigan, sostienen, necesitan cada vez más habilidades de ciencia de datos junto con pericia cualitativa, [[quantitative-research|cuantitativa]] y teórica.

Su marco aporta además la comprobación que importa aquí: la [[explainable-ai|IA explicable]] puede revelar si la codificación automatizada sigue la comprensión semántica o solo las palabras clave. Un pipeline de codificación que coincide con las etiquetas humanas puede estar leyendo igualmente lo incorrecto.

La evidencia cuantificada de que la automatización puede igualar la codificación humana, y no solo asistirla, proviene del análisis de conversaciones. [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi et al. (2026)]] evaluaron comparativamente el agrupamiento en hilos con LLM de transcripciones de grupos pequeños y luego probaron si las etiquetas de hilo explícitas sirven de andamiaje para la codificación posterior con el esquema relacional ABCDE: añadir etiquetas de hilo generadas por LLM a un prompt de una sola pasada elevó el kappa de Cohen para la codificación de movimientos de elicitación de 0,0502 a 0,6325, y el agrupamiento en hilos con LLM costó menos de 1 dólar por transcripción frente a unos 25 dólares para los hilos humanos. La estructura del discurso, y no la capacidad bruta del modelo, fue la que sostuvo la mejora.

[[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] ofrecen una tipología de liderazgo por etapas que clasifica cada una de las tres etapas del análisis (exploración, interpretación y confirmación) como dirigida principalmente por personas o por computadoras. En un estudio de caso práctico con 15 vídeos de aulas de [[secondary-education|secundaria]] de [[math-education|matemáticas]], un detector basado en la postura que operaba la exploración dirigida por computadora hizo aflorar 317 eventos de interacción entre docente y grupo, con los hallazgos significativos concentrados en los puntos clave que el propio heurístico de detección privilegiaba. Los indicadores de transcripción del LLM coincidieron con las personas sobre todo en constructos objetivos (κ = 0,778 para preguntas explícitas, 0,722 para hablar de matemáticas) y menos en los subjetivos (κ = 0,562 para necesidad de ayuda, 0,531 para posible confusión). Los autores citan a Barany et al. (2024), cuya comparación de cuatro flujos de trabajo de libros de códigos encontró que alternar la agencia humana y la de la IA producía los libros de códigos de mayor calidad, y enmarcan el liderazgo por etapas como una elección analítica nombrable y no como un valor predeterminado no examinado.

[[ober-prompt-engineering-interview-transcripts-2026|Ober et al. (2026)]] combinan codificación humana fundamentada, embeddings de SentenceBERT y agrupamiento por Propagación de Afinidad en un pipeline replicable y dirigido por personas para analizar transcripciones de entrevistas. Con seis grupos focales y 13 docentes de [[secondary-education|secundaria y bachillerato]] de EE. UU., el pipeline produjo 78 clústeres de primer nivel y 32 clústeres H para comunicación, y 79 y 32 para alfabetización digital, de los cuales la revisión humana conservó 14 y 16 clústeres significativos. El prompting de ChatGPT-4o y Copilot produjo etiquetas idénticas para el 33,3% (7 de 21) de los clústeres de comunicación y el 43,8% (7 de 16) de los de alfabetización digital, con similitudes de coseno medias entre 0,835 y 0,880. Los códigos derivados de los datos se asignaron después a un libro de códigos refinado de la Versión 2, que añadió una categoría de «enseñanza» e hizo explícitas las dimensiones sociales y contextuales, y la revisión humana de cada etiqueta no encontró [[hallucination-risk|alucinaciones]] claras.

[[potter-participatory-design-writing-analytics-2026|Potter et al. (2026)]] demuestran un análisis temático inductivo híbrido de principio a fin en el que GPT-4o generó códigos iniciales y temas preliminares dentro de una plataforma segura [[rag|aumentada por recuperación]], mientras quienes investigaban conservaban la autoridad interpretativa final. En grupos focales con nueve docentes de escritura universitarios, tres investigadores principales recodificaron las transcripciones de forma independiente, dos validadores externos revisaron todos los datos y el equipo consolidó cuatro temas (mejorar la claridad de las métricas y la [[feedback|retroalimentación]], la personalización y flexibilidad para el docente, la integración con las herramientas existentes y las mejoras de la interfaz), cada uno asociado a una revisión concreta del diseño de WAT-C. El modelo excluyó o reformuló citas en ocasiones, pero no fabricó ninguna, y el flujo de trabajo redistribuyó la labor investigadora en lugar de eliminarla: la verificación, la contextualización y la triangulación añadieron capas de revisión en vez de ahorrar tiempo.

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano et al. (2026)]] comparan cuatro estrategias de inyección de teoría para la construcción de libros de códigos con LLM (ateórica, teoría nombrada, referencias completas proporcionadas y artículos proporcionados) en 12 libros de códigos calificados por 5 evaluadores en 7 dimensiones. Nombrar la teoría sin aportar sus artículos superó a dar los textos completos en utilidad (4,40 frente a 3,20 de referencias completas proporcionadas) y en concreción (3,80 frente a 2,40 de artículos proporcionados), mientras que los artículos completos solo ganaron en alineación teórica (4,60 frente a 3,60) y reprodujeron las cuatro etapas del modelo a pesar de las instrucciones de evitarlas. El refinamiento humano siguió siendo esencial en ambos estudios: dos codificadores fusionaron propuestas de GPT que se solapaban, y los libros de códigos finales quedaron en 11 y 15 constructos, así que el flujo de trabajo fue colaboración y no delegación.

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou et al. (2026)]] aportan la primera evidencia de codificación en la modalidad de vídeo, con la codificación de transcripciones de aula por GPT-4o alcanzando un kappa de 0,91 en Colaboración Coordinada frente al kappa de 0,83 entre personas. Los evaluadores humanos aplicaron la [[rubrics|rúbrica]] de transcripción de forma fiable, con ICC de 0,89 a 0,99 en exactitud, exhaustividad y especificidad en un subconjunto codificado por duplicado. El diseño por etapas (transcripción con MLLM seguida de codificación con LLM basada en la transcripción) fue el que sostuvo el resultado, ya que la codificación directa del vídeo coincidió con las personas como máximo en un kappa de 0,20.

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone et al. (2026)]] reportan el mayor caso de codificación con múltiples partes interesadas hasta la fecha, con un ajuste fino de GPT-4o-mini sobre 14.100 reflexiones de estudiantes que produjo 18.883 muestras etiquetadas en una escuela, una universidad y un departamento estatal de educación. La exactitud dependía del constructo: el Establecimiento de Objetivos alcanzó el 91,28%, la Reflexión sobre el Aprendizaje el 67,44% y la Regulación del Esfuerzo el 60,74%, con un 81,94% global en la partición final. El flujo de trabajo de codiseño de nueve etapas costó unas 744 horas, casi 500 de ellas de labor especializada de desarrollo de algoritmos.

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith et al. (2026)]] ofrecen la primera descomposición directa de la codificación deductiva entre LLM y personas, con cuatro modelos en 240 celdas de diseño, 8.040 filas de datos y 60.060 prompts sobre ensayos de conceptos teóricos. La identidad del modelo dominó la varianza: eta cuadrado parcial de 0,19 de la varianza de correlación y F = 578,36 en el modelo de sesgo, mientras que el tipo de prompt no fue significativo. La calidad se separó del precio: Claude Sonnet 4 registró el logit de error de modelo más bajo (-1,90) frente a -1,05 de GPT-4.1 Mini, y Gemini 2.5 Pro costó 178,13 dólares pero rindió por debajo de GPT-4.1 Full, de 56,77 dólares.

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober et al. (2026)]] mapean sistemáticamente el acuerdo de codificación a nivel de constructo, ejecutando ocho configuraciones de ChatGPT-4o frente a dos codificadores humanos entrenados en cinco constructos de los diálogos del estudiantado con un [[pedagogical-agent|agente pedagógico]]. El kappa de autoconsistencia osciló entre 0,865 y 0,890 en las configuraciones, mientras que el kappa entre personas y LLM solo abarcó de 0,000 a 0,419, así que la consistencia sin alineación humana es una señal diagnóstica que apunta a la operacionalización del constructo, es decir, al instrumento y no al modelo.

## Análisis de datos y las implicaciones epistémicas

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen y Graulich (2026)]] apremian la propia producción de conocimiento de la disciplina, y su artículo es la columna vertebral del argumento. Anclados en el relato de Hasok Chang (2004) sobre la iteración epistémica —etapas sucesivas de conocimiento que se apoyan unas en otras hacia objetivos epistémicos—, trazan un paralelismo con los aproximadamente 150 años de desarrollo del termómetro y sostienen que la disciplina puede estar ahora dentro de una iteración comparable.

Su preocupación central es epistémica y no técnica. El problema de la medición nómica de Chang sostiene que medir una cantidad requiere una ley que la relacione con algo observable, pero esa ley no puede ponerse a prueba empíricamente sin conocer ya la cantidad. Las funciones de [[educational-measurement|medición]] derivadas de la IA, que emergen de los datos de entrenamiento y la optimización y no de quien investiga, pueden intensificar esto en lugar de resolverlo, porque pueden parecer precisas y predictivas mientras permanecen opacas.

El marco tiene siete fases: enmarcar el problema; instrumentación y medición; experimentación e inferencia basada en evidencia; comparaciones y replicación; construcción de normas y consenso; implementación y sus consecuencias; y refinamiento continuo. Los autores las presentan como dimensiones analíticas que pueden repetirse, solaparse o estar ausentes, no como una secuencia validada.

La comparabilidad es la fase con el filo de [[equity-in-ai-education|equidad]] más agudo. El principio de Regnault exige que un instrumento dé la misma lectura en las mismas condiciones y que los instrumentos de un mismo tipo coincidan, pero la comparabilidad debe extenderse a través de las poblaciones estudiantiles, y el [[machine-learning|aprendizaje automático]] tiende a codificar mejor las ideas canónicas que las diversas formas en que el estudiantado expresa las más débiles.

También nombran un problema de rendición de cuentas. Quienes investigan usan modelos preentrenados cuyos datos de entrenamiento, [[llm-training-and-fine-tuning|ajuste fino]] y objetivos pueden desconocer, añadiendo una capa de dependencia epistémica; como estos sistemas emergen de redes sociotécnicas, la responsabilidad se vuelve difícil de asignar: un «problema de muchas manos».

La honestidad necesaria es que el artículo no reporta datos y no establece ningún efecto de aprendizaje. No muestra que las metodologías de IA mejoren la investigación ni produzcan conclusiones más válidas; esa comparación se plantea como trabajo futuro, y los autores admiten que su hipótesis «bien podría resultar incorrecta».

## Escritura, citación e integridad de la investigación

La escritura es donde la asistencia de IA es más visible y donde sus fallos son más consecuentes, porque una referencia es una afirmación de responsabilidad. [[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] auditaron toda la ACM Digital Library —723.930 publicaciones y 15.872.533 referencias— y rastrearon 113.588 referencias de 5.225 artículos de educación en informática publicados desde 2021 en adelante.

Verificaron manualmente 828 registros sospechosos y encontraron 30 referencias que contenían información bibliográfica verificablemente fabricada en 14 artículos, todos de 2025 y 2026. En el SIGCSE Technical Symposium el recuento pasó de 3 en las actas de 2025 a 17 en 2026, apareciendo en el 2,3% de los artículos de las actas de 2026. Diecisiete de las 30 eran híbridos que emparejaban un título real con autores fabricados o incorrectos.

Su recuento es un límite inferior deliberado, y presentan el problema como compartido y no resuelto por el software. Los autores deberían verificar cada obra citada, sobre todo cuando se usó IA generativa en la escritura; los revisores no pueden auditar cada referencia, así que las sedes adoptan comprobaciones específicas; las editoriales deberían mejorar los metadatos. La detección automatizada hereda los defectos de los metadatos que trata como verdad de referencia.

Los efectos de escala de la escritura con IA aparecen en un segundo estudio bibliométrico. [[ai-assisted-writing-research-teams|Wang et al. (2026)]] analizaron 147.074 publicaciones de revistas del portafolio PLoS y Nature desde 2020 y asociaron la escritura asistida por IA con equipos más pequeños e inclinados a lo júnior. En el cambio extremo de ninguna a plena asistencia de IA, el tamaño del equipo fue un 22,1% menor en PLoS y un 45,5% menor en Nature (β de Poisson = −0,250 y −0,607, ambos p < 0,01).

El impacto no se resintió de forma evidente. Alrededor del 7,34% de los artículos de PLoS asistidos por IA y el 7,40% de los de Nature alcanzaron el 5% superior del FWCI, por encima de ambos grupos de comparación escritos por humanos, y las comparaciones emparejadas mostraron una probabilidad 3,0% y 2,7% mayor de FWCI del 5% superior (ambos p < 0,01). Los datos son observacionales, así que los autores declinan afirmaciones causales fuertes.

## Agentes persistentes en el entorno de investigación

Más allá de los prompts únicos, se están incorporando [[agentic-ai|agentes persistentes]] en el propio espacio de trabajo de la investigación. [[persistent-ai-agents-academic-research|Alzahrani (2026)]] reporta un estudio de caso de 115 días y un único investigador sobre un agente con memoria duradera, archivos locales, herramientas externas, rutinas programadas y roles delegados, ejecutándose en el espacio de trabajo de un médico-científico.

Los resultados descriptivos son cuantiosos. La telemetría recuperable del agente principal contenía 75.671 registros desduplicados a lo largo de 96 días activos, una fracción de días activos de 0,835; el espacio de trabajo contenía 502 archivos relacionados con la memoria, 17 directorios de agentes configurados y 57 archivos de habilidades. Un subconjunto estricto de 25 días de mayo contenía 627 eventos completados por el modelo y 73.950.305 tokens registrados, de los cuales el 82,9% eran lecturas de caché, con aproximadamente US\$1.961 en gasto de sistema observado.

La principal contribución del estudio es un marco de medición —PARE-M— construido porque los resultados que un agente persistente debe apoyar, como la [[governance|gobernanza]] y el coste por artefacto, son invisibles a los [[benchmark|benchmarks]] episódicos. Su hallazgo negativo central es que el volumen agregado de interacción no demostró una reducción de la aportación humana: a medida que se acumulaban la memoria y los procedimientos, se ampliaba el alcance del trabajo delegado, de modo que el patrón más sólido es la expansión de la capacidad y no una sustitución de trabajo probada.

Las limitaciones son las que invita un único caso autoobservado. Un investigador era usuario, diseñador, fuente de datos, analista y beneficiario, sin grupo de control, sin período de referencia y sin codificador independiente para los eventos de gobernanza.

## Estudiantes simulados como instrumentos de investigación y evaluación

[[simulating-students|Simular estudiantes]] cubre la técnica y el fenómeno: cómo construir un estudiante sintético cuyo estado de conocimiento y errores sean lo bastante fieles para representar a una persona. El mismo aparato sirve como instrumento de investigación y evaluación: para qué sirve un estudiante sintético cuando una intervención, un instrumento, un benchmark o un tutor debe probarse a una escala o en condiciones que los estudiantes reales no pueden proporcionar.

El uso más claro es evaluar un tutor a lo largo del tiempo. [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al. (2026)]] sitúan a un agente tutor en una relación de 30 días con un estudiante simulado cuyo dominio, procedente de un modelo de [[knowledge-tracing|trazado de conocimiento]] entrenado con datos de estudiantes reales, impulsa sus respuestas. Al evaluar 10 adaptadores de agente, todos los adaptadores se estancaron en un plazo de 5 a 10 días muy por debajo de una referencia de aprendizaje ideal, un resultado que la evaluación de una sola sesión no puede alcanzar. Una comprobación de calibración frente a la precisión observada en las sondas se ajusta a la diagonal (ECE 0,049, Brier 0,033 sobre 1,19 millones de intentos).

La fidelidad es la condición previa, y es medible. [[beagle-grounded-learner-emulation-2026|Wang et al. (2026)]] reportan una divergencia conductual respecto a las trazas de estudiantes reales de DKL = 0,31 frente a 0,53 del mejor baseline, y en una prueba de Turing con 71 evaluadores sus trazas fueron estadísticamente indistinguibles de los datos de estudiantes reales (52,8% de precisión, d′ = 0,15). El fallo que hay que evitar es el sesgo de competencia: los modelos con prompting resuelven la tarea demasiado bien para representar a personas novatas.

El estado de creencia es la parte fácil de falsificar. [[llm-student-simulation-misconception-faithfulness|Do, Sonkar y Sachan (2026)]] mostraron que, en siete modelos de 4B a 120B parámetros, los simuladores abandonaban una [[misconceptions|concepción errónea]] asignada y volvían a resolver desde el conocimiento interno a tasas casi uniformes bajo retroalimentación dirigida, desalineada y genérica. Cuantifican esto con una Puntuación de Cambio Selectivo y elevan la fidelidad hasta +0,56 mediante entrenamiento, que es la cuestión: el [[prompt-engineering|prompting]] de una persona no construye a un aprendiz.

Los estudiantes simulados sirven también como banco de pruebas controlado para los propios instrumentos de evaluación. [[llm-judged-helpfulness-pedagogy-signal|Fan et al. (2026)]] emparejaron cada una de tres bases de tutores con un estudiante simulado débil fijo bajo un protocolo preregistrado y encontraron que las rúbricas de utilidad de propósito general aportan poca señal [[pedagogy|pedagógica]], con siete políticas que abarcan 2,3 puntos de pedagogía juzgada dentro de una banda de 0,25 puntos de utilidad juzgada. Los turnos que revelaban respuestas iban seguidos de menos trabajo independiente del estudiantado en todas las bases.

La cautela merece decirse sin rodeos: el veredicto de un [[simulation|simulador]] solo es tan bueno como el simulador, y su cobertura tiende a los aprendices más fáciles.

## Investigación del profesorado: SoTL e indagación en el aula

La investigación del profesorado es la rama que la evidencia documenta menos. La erudición de la enseñanza y el aprendizaje y la investigación en el aula son indagaciones del profesorado —un docente que estudia su propio curso, a menudo a pequeña escala, a menudo como autoestudio— y la literatura no ofrece un relato investigado del uso de la IA en ese modo.

La evidencia más cercana es adyacente y no pertinente. Los estudiantes de posgrado de [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai y Chan (2026)]] estaban aprendiendo a ser investigadores, no estudiando su propia enseñanza. El equipo de [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] realizó una revisión interdisciplinaria formal, no un proyecto local. Los estudios bibliométricos describen disciplinas y editoriales, no aulas.

La afirmación honesta es, por tanto, una laguna y no un hallazgo. La indagación del profesorado asistida por IA es plausiblemente generalizada y casi indocumentada; presentar la evidencia de automatización de revisiones y bibliométrica como si resolviera cómo debería usar un docente la IA para estudiar su propia enseñanza sería extralimitarse.

Lo que puede trasladarse es una disposición y no un resultado: nombrar el papel de la IA en los métodos, mantener humanas las decisiones interpretativas y reportar qué se verificó y qué no.

## Implicaciones para la práctica

- Quienes investigan pueden asignar la automatización a pasos procedimentales como la criba de resúmenes, mientras mantienen la extracción, la conciliación y la síntesis como trabajo interpretativo humano.
- Los autores pueden verificar a mano cada obra citada cuando la IA generativa asistió a la escritura, ya que las referencias fabricadas pueden esconderse en metadatos plausibles y los revisores no pueden auditar cada entrada.
- Los metodólogos pueden informar del papel de la IA y de la verificación realizada, incluidos qué decisiones de criba y códigos comprobó una persona, en lugar de citar una herramienta como caja negra.
- Quienes investigan con estudiantes simulados pueden comprobar su fidelidad en concepciones erróneas conocidas antes de confiar en un veredicto, porque una persona fluida no es un aprendiz fiel.
- Quienes investigan cualitativamente pueden auditar si la codificación automatizada sigue el significado o las palabras clave comparando una muestra con la salida explicable del modelo y con la codificación humana independiente.
- Los líderes de investigación pueden juzgar a los agentes persistentes por artefactos verificados y por el coste por artefacto en lugar del volumen de interacción, ya que más actividad puede significar más capacidad y no menos trabajo.

## Lo que la evidencia aún no establece

- **Ninguna comparación directa.** Martin et al. plantean la comparación entre métodos asistidos por IA y tradicionales como trabajo futuro. Ningún artículo ancla muestra que una metodología de IA produzca conclusiones más válidas.
- **Diseños débiles en todo el conjunto.** Los anclas son una propuesta de marco, el relato reflexivo de un equipo, un informe de taller, un estudio de grupo focal y bibliometría observacional. Ninguno es un [[rct|ensayo controlado]] de un método asistido por IA.
- **Una laguna de notificación, no una auditoría de la práctica.** PRISMA-LLM lee el silencio a nivel de artículo; un flujo de trabajo sin evaluación en su artículo aún puede estar validado en otro lugar.
- **La investigación del profesorado está infrarrepresentada.** Solo un puñado de estudios mencionan el SoTL o la investigación en el aula, así que la evidencia no puede fundamentar afirmaciones sobre docentes que estudian su propia práctica.
- **Un blanco móvil.** Las herramientas mejoran más rápido que la publicación, así que un hallazgo sobre un flujo de trabajo de 2025 describe una generación de sistemas que puede que ya no exista en esa forma.

## Concepciones erróneas

- **«Los artículos sobre LLM y sobre software se evalúan igual de bien.»** Desde 2023, el **38,0% de los artículos sobre software y producto no informaban de ninguna evaluación, frente al 9,3% de los artículos sobre LLM**. La brecha es grande y va contra el supuesto de que las herramientas más nuevas se prueban con menos rigor.
- **«Estratificar por tarea resuelve la brecha.»** **La brecha sobrevive a la estratificación**: en criba y selección, los artículos sobre software promediaban **3,2 ítems de evaluación sustantiva con un 39,3% que no informaba de ninguno**, mientras que los de LLM promediaban más. La diferencia es una propiedad sistemática de la clase de artículo, no de la tarea.
- **«Una evaluación positiva significa que el flujo de trabajo cumplió el nivel exigido.»** Entre **118 artículos sobre LLM con evaluaciones solo positivas, el 52% seguía informando de al menos una preocupación de que el flujo de trabajo quedaba por debajo del nivel requerido para su función**. La mitad de las evaluaciones positivas contenían su propia refutación.

## Cita

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.
