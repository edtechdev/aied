---
title: "Enseñanza de la lectura"
created: "2026-11-05T02:16:00-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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
    date: "2026-11-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
translation_of: "concepts/reading-education"
source_updated: "2026-12-23T08:56:15-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Enseñanza de la lectura** — la enseñanza y la evaluación de la lectura: comprensión, fluidez, vocabulario y motivación para leer, junto con el diseño de textos a la dificultad adecuada para cada lector. En la [[ai-education|educación con IA]] la literatura se despliega en cuatro líneas: herramientas que apoyan a los lectores mientras leen, herramientas que evalúan la lectura, herramientas que adaptan o generan texto para el nivel de un lector, y la [[educational-measurement|cuestión de medición]] que subyace a las tres anteriores: qué hace difícil un texto y si la **legibilidad** lo capta. La lectura es un dominio propio, distinto del [[language-learning|aprendizaje de lenguas]] (adquirir otra lengua), de la [[english-education|enseñanza del inglés]] (EAP/EFL/ESL, que tiene su propia vertiente de lectura y legibilidad) y de la [[writing-education|escritura]] (componer texto): trata del encuentro del lector con el texto. La evidencia es prometedora pero desigual: varios pilotos, un puñado de instrumentos validados y pocas comparaciones controladas. Donde solo existe un estudio pequeño, la evidencia se informa como tal.

## Preguntas para reflexionar

- Cuando una herramienta de IA ayuda a un estudiante a comprender un pasaje, ¿qué ha aprendido el estudiante: el contenido, una estrategia de lectura o cómo pedirle la respuesta a la herramienta? ¿Cuál de esas cosas quiere evaluar?
- Las fórmulas de legibilidad cuentan palabras y longitudes de oración. ¿Qué deja fuera eso de la experiencia que un lector tiene de un texto, y qué mediría usted en su lugar?
- Si la IA puede reescribir cualquier texto al nivel de lectura de un estudiante, ¿deja de importar el nivel en sí, o el estudiante sigue necesitando enfrentarse tarde o temprano a un texto difícil?
- ¿A quién beneficia que la evaluación de la lectura se genere automáticamente: a la carga de trabajo del [[teacher-role|docente]], a la motivación del estudiante o a la validez de la puntuación? ¿Pueden mejorar las tres cosas a la vez?
- La dificultad de lectura es también una cuestión de accesibilidad. ¿En qué deberían diferir las herramientas para lectores con dificultades, estudiantes [[multilingual-learning|multilingües]] y estudiantes neurodivergentes de un asistente de lectura de propósito general?

## Introducción

La enseñanza de la lectura es una vertiente joven de la investigación sobre IA en educación. La mayoría de los estudios son pequeños y recientes, y se agrupan en torno al texto más que en torno a los lectores: generar un pasaje, simplificarlo, puntuarlo o juzgar su dificultad. La pregunta que los une es si una máquina puede decir cuán difícil será un texto para un lector concreto, y si puede actuar sobre ese juicio sin eliminar el trabajo que la lectura debe hacer.

Aparecen cuatro líneas de trabajo:

- **Apoyar al lector** mientras lee, incluidas herramientas motivacionales y de acompañamiento.
- **Evaluar la lectura**, mediante pasajes generados, cuestionarios y [[ai-feedback-quality|retroalimentación de IA]] sobre el trabajo de lectura.
- **Adaptar y generar texto** a un nivel objetivo, desde la simplificación hasta los materiales diferenciados.
- **Medir la legibilidad y la dificultad del texto**, la capa de la que dependen las otras tres.

## Apoyar a los lectores mientras leen

Una aplicación móvil de lectura con IA puede mejorar la lectura en inglés del estudiantado de primaria más que la enseñanza dirigida por el profesorado en un ensayo breve. [[al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026|Al-Nawaiseh (2026)]] realizó un cuasiexperimento con 60 estudiantes de quinto grado en dos clases intactas de Jordania; una usó la aplicación Epic durante cuatro semanas mientras la otra continuó con la enseñanza tradicional. Una tarjeta de observación de doce ítems puntuó la lectura antes y después, y un ANCOVA controló las puntuaciones del pretest. El grupo experimental terminó muy por delante, con un efecto grande informado. La muestra pequeña, las clases intactas y la corta duración limitan la generalización.

Un ciclo de lectura enseñado puede importar más que el acceso a un chatbot. [[ironsi-enhancing-reading-comprehension-autonomy-foreign-2026|Ironsi y Bostanci (2026)]] siguieron a 86 estudiantes de inglés de nivel intermedio en cuatro clases universitarias intactas durante ocho semanas, comparando un asistente basado en ChatGPT integrado en un ciclo explícito de lectura con los mismos textos enseñados sin él. Las clases asistidas obtuvieron puntuaciones más altas en una prueba de comprensión desarrollada por los investigadores e informaron de mayor autonomía. Las entrevistas describieron a estudiantes que pasaban de la consulta frecuente a preguntas selectivas contrastadas con la fuente, algo que los autores atribuyen a la mediación docente y a la alfabetización crítica en IA. Los resultados se apoyan en una prueba escrita por el propio estudio, y las clases no se aleatorizaron.

Leer con [[generative-ai|IA generativa]] produce resultados inconsistentes en comprensión —ganancias en un estudio, ninguna [[transfer-of-learning|transferencia del aprendizaje]] en otro— y el instrumento AIR se construyó sobre la hipótesis de que la varianza está en por qué los lectores recurren a la herramienta. Brann, Etgar y Sidi desarrollaron y validaron una escala de 21 ítems con cuatro motivos: orientado a la tarea, sentirse bien, traducción y bajo esfuerzo ([[air-scale-motivations-ai-reading-2026|Brann et al., 2026]]). Su evidencia proviene de 425 estudiantes británicos de [[higher-ed|educación superior]] en la muestra exploratoria y 414 en la confirmatoria, con índices de ajuste de CFI 0,95 y RMSEA 0,056. La distinción importa para la práctica: un lector que usa la herramienta para terminar una tarea está en una postura distinta de quien la usa para evitar el esfuerzo, y el bajo esfuerzo es el motivo que los autores señalan como el que hay que vigilar por el procesamiento superficial.

Leer con IA también pide una taxonomía de prácticas, no solo estudios de resultados. [[hutchison-taxonomy-literacy-practices-engaging-artificial-2026|Hutchison, Filderman y Ezeihejafor (2026)]] proponen siete prácticas de alfabetización interconectadas para leer y escribir con IA generativa, desde interrogar respuestas sintetizadas hasta el prompting iterativo y la evaluación posterior a la generación. Tratan la ética y la comprensión de texto impreso como intrínsecas a cada práctica y presentan la taxonomía como socialmente situada y no como una secuencia de desarrollo; el artículo es conceptual y no pone a prueba las prácticas empíricamente.

Una ruta distinta enseña las estrategias de forma explícita en lugar de asistir a quien lee en el acto. PRISM, un tutor inteligente web para secundaria, combina el marco Knowledge Acquisition and Transformation (KAT) con el Integrated Model of Text and Picture Comprehension y asigna cada lección a un estándar de ciencias de Texas que se evalúa con frecuencia y a una estructura textual. En un caso de diseño, [[beerwinkle-prism-tutor-science-reading-2026|Beerwinkle et al. (2026)]] documentan cuatro ciclos de revisión de profesionales en ejercicio y una revisión interna que dieron forma a pasajes, diagramas y preguntas; no se recopilaron datos de resultados del estudiantado, y la retroalimentación directa del estudiantado quedaba fuera de la aprobación del IRB del proyecto. El caso muestra lo que exige la enseñanza explícita de la comprensión y la visualización a nivel de diseño de lecciones, no si PRISM mejora la lectura.

Ese es un resultado de medición, no un estudio de resultados, y la distinción importa. Ningún [[rct|ensayo controlado]] de un compañero de lectura muestra aún ganancias duraderas de comprensión.

La enseñanza explícita de estrategias tiene un resultado de comprensión y no solo un caso de diseño: en un curso de lectura EFL de 16 semanas, dos secciones intactas que trabajaron el previo, el cuestionamiento, la inferencia, el monitoreo y el resumen superaron ambas la rutina habitual en una prueba de comprensión de 60 puntos ([[aldamen-ai-assisted-reading-strategies-efl-2026|Aldamen et al., 2026]]). Añadir ChatGPT como entrenador de estrategias produjo la media ajustada más alta, 4,54 puntos por encima de la enseñanza dirigida por el profesorado, pero los autores tratan esa comparación a nivel de estudiante como exploratoria y no encontraron diferencias significativas entre las dos secciones instruidas en el uso de estrategias declarado (p = 0,060).

Akinwumi y colegas (2026) convierten los metadatos de preguntas en siete familias de andamiaje y 28 realizaciones superficiales, y muestran que los andamiajes de LLM condicionados por el MKO contienen más indicios narrativos-de evidencia y de inferencia que las consignas genéricas; el marco explicita el diseño de andamiaje sensible a la tarea mientras deja sin probar el efecto sobre el aprendizaje ([[akinwumi-mko-2-adaptive-scaffolding-2026|Akinwumi et al., 2026]]).

## Evaluar la lectura

La evaluación de la lectura es donde la IA aparece más a menudo como un dispositivo que ahorra trabajo. El estudio de caso profesional de Almirabi construyó la Evaluación de Lectura Motivacional Mediada por IA en torno a seis cuestionarios de opción múltiple con 53 [[undergraduate-education|estudiantes de grado]] de EFL con L1 árabe, pasando de un pasaje de libro de texto a pasajes generados por IA, y de la aplicación en línea sin supervisión al papel con vigilancia ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Las puntuaciones subieron del 69,4% en el cuestionario del libro de texto a una media de ciclo del 76,5%, con el agregado de IA 4,2 puntos por encima del cuestionario del libro de texto una vez excluidos los cuestionarios sin supervisión. El autor es explícito en que la fuente del pasaje, la modalidad de aplicación, la vigilancia y la secuencia no se aislaron, y en que la [[motivation|motivación]] nunca se midió, de modo que los datos son compatibles con un beneficio motivacional más que evidencia de él.

La retroalimentación sobre resúmenes también se está probando como una vía hacia la comprensión lectora. [[kzltas-primary-school-classrooms-chatgpts-text-2026|Kızıltaş (2026)]] comparó dos clases intactas de cuarto grado en Van, Turquía, durante seis semanas: una revisaba resúmenes tras la retroalimentación de ChatGPT con orientación docente, mientras la otra recibía la retroalimentación habitual del profesorado. Ambas mejoraron, y el estudio informó de una ventaja de comprensión para la clase con ChatGPT junto con opiniones más positivas sobre resumir; el diseño no equivalente y las dos clases limitan las afirmaciones causales.

Un segundo estudio avanza en la dirección opuesta, tratando la retroalimentación de IA como un proceso centrado en el estudiante y no como una comodidad de puntuación. En un cuasiexperimento de dos meses con 200 estudiantes de séptimo grado en Shenzhen, la [[feedback|retroalimentación]] apoyada en ChatGPT sobre lectura en chino produjo una ganancia de 30,40 puntos en una medida de retroalimentación y de 17,95 en orientación a la retroalimentación, frente a descensos en la clase con retroalimentación convencional ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen et al., 2026]]). El mecanismo que se afirma es la [[feedback-literacy|alfabetización en retroalimentación]], no la comprensión, y la pregunta de [[assessment|evaluación]] —si las puntuaciones significan lo mismo en todas las condiciones— queda abierta.

[[cubilla-bonnetier-development-validation-sara-assisted-reading-2026|Cubilla-Bonnetier et al. (2026)]] llevan la evaluación de la lectura a una tableta y a la puntuación automática: SARA administra una batería de lectura en español a estudiantado de primaria en República Dominicana y puntúa las respuestas orales con modelos de voz entrenados con dos equipos independientes de evaluadores humanos. La validación es tanto convergente como evolutiva, con el decodificado dominando los primeros grados y la comprensión oral más tarde, pero el estudio es una validación de una herramienta de un solo país y no una prueba de ganancias de aprendizaje en el aula.

## Legibilidad: qué hace difícil un texto

La legibilidad es la medición más antigua de este ámbito y la que la IA desestabiliza más. Una puntuación Flesch–Kincaid o Lexile estima la dificultad a partir de rasgos superficiales, principalmente la longitud de palabras y oraciones. CLARA se construyó sobre la objeción de que dos historias con la misma puntuación pueden exigir un trabajo cognitivo, lingüístico y socioemocional distinto: su taxonomía de desarrollo de 122 etiquetas alcanzó una exactitud de solapamiento de 0,904 frente a las referencias de edad de las editoriales y un acuerdo de 0,81 con clasificaciones ciegas de educadores, frente a 0,603 de la fórmula FKGL ([[clara-developmental-appropriateness-children-stories-2026|Yin et al., 2026]]). El problema de [[assessment-validity|validez]] es el punto: una fórmula puede ser fiable y aun así medir lo equivocado.

Dos estudios más amplían la brecha. Bird fusiona la clasificación con transformadores y rasgos de lingüística computacional para situar la literatura en inglés en una Key Stage del Reino Unido, alcanzando F1 0,996 y empaquetando el resultado como una herramienta para docentes ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark et al. descienden completamente por debajo de la superficie y miden construcciones con costes de procesamiento conocidos —n-gramas de baja frecuencia, dependencias largas, sustantivos apilados, verbos denominales, sujetos inanimados, relativas de objeto reducidas— y encuentran que los modelos recientes las usan en exceso en relación con sus propias paráfrasis que preservan el significado y con las referencias humanas de base ([[clark-ai-generated-language-readability-2026|Clark et al., 2026]]). La legibilidad, con esta evidencia, es una propiedad de las demandas de procesamiento del texto y de quién lo produjo, no solo de sus estadísticas de longitud.

La consecuencia práctica es que una puntuación de nivel de grado es una garantía débil sobre cualquier texto, y una garantía particularmente débil sobre un texto escrito por IA.

La percepción del público objetivo ahora puede medirse directamente. [[thome-perceived-text-complexity-student-profiles-2025|Thome et al., 2025]] recopilaron un conjunto de datos de 3.954 anotaciones de 193 estudiantes alemanes de [[secondary-education|secundaria]] que calificaron oraciones de guías de estudio de orientación profesional y de Wikipedia, y encontraron que los lectores discrepaban de la fórmula: el 72,8% de las anotaciones eran muy fáciles o fáciles a pesar de las bajas puntuaciones de Flesch-Reading-Ease de la muestra. El análisis SHAP de un modelo basado en perfiles mostró que los rasgos del lector impulsaban esa percepción: la lengua hablada en casa fue el rasgo personal más influyente (0,09), por delante del género (0,08) y de la habilidad autoevaluada en alemán (0,07), de modo que una puntuación de nivel de grado no solo pasa por alto las demandas de procesamiento del texto, sino también de quién es la experiencia de lectura que mide.

## Adaptar y generar texto

La adaptación puede producir ganancias distintas dentro de una misma aula. [[aldamen-adapt-reading-input-mixed-proficiency-2026|Aldamen et al. (2026)]] hicieron que 48 estudiantes de tercer año de la especialidad de inglés de una universidad leyeran narrativas originales y adaptadas con IA, respondiendo ítems de inferencia y de información específica con el orden contrabalanceado. Los textos adaptados produjeron ganancias grandes para lectores de nivel Intermedio-Bajo en ambos resultados, mientras los lectores de nivel Avanzado-Bajo puntuaron de forma similar en cualquiera de las dos versiones. Los autores interpretan esto como un beneficio contingente al nivel de dominio, coherente con Krashen y la teoría de la carga cognitiva, acotado por la muy baja fiabilidad de los ítems de información específica.

El mayor grupo de estudios genera o reescribe texto para un lector. Tres enfoques difieren en qué controlan:

- **Generación controlada por nivel.** El [[llm-training-and-fine-tuning|ajuste fino]] de tres modelos de 8B con un [[curriculum-design|plan de estudios]] de lectura infantil diseñado por expertos e historias de GPT-4o y Llama 3.3 70B superó a ambos modelos mayores de cero disparos en métricas relacionadas con la dificultad, con problemas de seguridad insignificantes ([[llm-children-reading-story-generation|Li et al., 2026]]).
- **Materiales diferenciados.** Un flujo de trabajo de IA generativa con roles para materiales de lectura de [[english-education|EAP]] mejoró los resultados principalmente añadiendo capas de apoyo específicas por nivel de dominio —glosas, descomposición de oraciones, señales retóricas, consignas críticas— en lugar de cambiar la complejidad del pasaje, con el mayor efecto entre [[learners|estudiantes]] de alto dominio (d = 1,40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Lecturas de curso a medida.** Un curso de posgrado sustituyó su libro de texto por lecturas bajo demanda adaptadas al interés y al nivel de comprensión; 24 estudiantes las valoraron como útiles y el 75% coincidió en que aprendieron más, mientras que el análisis de los artefactos encontró falta de trazabilidad y citas inconsistentes ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

La simplificación es la cuarta variante, y su cuello de botella es la evaluación y no la generación. MuTSE empareja una canalización de generación por modelo y consigna con un motor de alineación semántica por niveles, de modo que las simplificaciones pueden compararse y puntuarse con criterios pedagógicamente significativos en lugar de con un único número de legibilidad ([[text-simplification-its|Roscan et al., 2026]]).

## Lectores, interfaces y acceso

La lectura es también una cuestión de acceso. AIRRI presenta el material de las tareas como imágenes perturbadas para derrotar las canalizaciones de captura de pantalla a [[llm|LLM]], y sus autores informan honestamente del coste en legibilidad: las superposiciones de rayas fueron juzgadas legibles por los cuatro expertos en diseño y tipografía entrevistados, mientras que el error de extracción alcanzó el 100% ([[airri-machine-resistant-reading-interface-2026|Airri et al., 2026]]). El intercambio entre legibilidad para la máquina y legibilidad para la persona es una decisión de diseño con un precio en accesibilidad.

Para estudiantes con dislexia, una revisión guiada por [[meta-analysis-systematic-review|PRISMA]] de 72 estudios de 2018 a 2024 encuentra que la IA se usa para la detección, el [[assistive-technology|apoyo asistivo]] y el [[personalized-learning|aprendizaje personalizado]], pero con una base de evidencia fragmentada y poca validación experimental; la IA generativa está mínimamente representada ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi et al., 2026]]). La dificultad de lectura es donde la [[neurodiversity|neurodiversidad]] y la [[accessibility|accesibilidad]] se encuentran con la agenda general de la lectura, sin tratarlas como un tema aparte.

## Implicaciones para la práctica

El profesorado puede preguntar a un lector por qué recurrió al asistente antes de juzgar su salida, ya que la escala validada separa el uso orientado a tareas de un motivo de bajo esfuerzo que los autores señalan para el procesamiento superficial.

El profesorado puede combinar el asistente con la toma de notas en lugar de sustituir las notas por el diálogo, porque la toma de notas sola superó al chatbot en retención y comprensión, y algunos estudiantes copiaron su redacción en sus notas.

Quienes diseñan el currículo pueden añadir capas de apoyo como glosas y descomposición de oraciones en torno a un pasaje en lugar de bajar su nivel, ya que el estudio de diferenciación situó sus ganancias en esos apoyos.

Quienes diseñan la evaluación pueden exigir que la fuente del pasaje, la modalidad de aplicación y la vigilancia permanezcan fijas antes de leer un cambio de puntuación como aprendizaje, porque esas condiciones se variaron juntas en el caso de evaluación de la lectura.

Quienes forman al profesorado pueden pedir a los candidatos que prueben la dificultad con lectores de la población prevista en lugar de con una fórmula de legibilidad, porque el estudiantado calificó los textos como fáciles donde la fórmula predecía dificultad.

Quienes desarrollan al profesorado pueden comprobar que una herramienta de alfabetización temprana enseña la correspondencia sonido-símbolo en una secuencia validada y usa texto decodificable, ya que las herramientas generales de lectura y los puntos de referencia rara vez lo evalúan.

## Qué muestra y qué no muestra la evidencia

Una revisión sistemática de 136 artículos encuentra que la IA generativa se asocia fuertemente con ganancias en escritura y una evidencia mucho más delgada en comprensión lectora. [[sanz-tejeda-impact-generative-academic-reading-writing-2026|Sanz-Tejeda et al. (2026)]] buscaron en Web of Science y Scopus hasta marzo de 2025 y usaron NotebookLM para una pasada temática preliminar verificada mediante una relectura humana. Los estudios de escritura informan de mejor coherencia, organización, riqueza léxica y argumentación, mientras que la lectura aparece sobre todo en estudios de comprensión y simplificación. Los autores contrapesan las ganancias con la dependencia excesiva, un compromiso metacognitivo más delgado y problemas de integridad que los detectores no pueden zanjar. Los estudios revisados se apoyan en encuestas transversales y cuasiexperimentos pequeños.

La vertiente es rica en medición y pobre en resultados. Hay instrumentos validados (AIR), modelos de dificultad validados (CLARA, Bird) y un conjunto creciente de herramientas de generación y simplificación. Hay muy pocos estudios controlados que conecten una intervención de lectura con ganancias de comprensión, y varios de los estudios de evaluación confunden la fuente del pasaje con la modalidad de aplicación o la vigilancia. Los tamaños de muestra son pequeños: 53 estudiantes en el caso de evaluación de la lectura, 24 en el estudio de lecturas a medida, 200 estudiantes de séptimo grado en el cuasiexperimento más grande fuera de la evaluación de Irlanda del Norte de 2026. La evidencia documenta un espacio de diseño, no un efecto establecido.

La fluidez en los primeros cursos de [[primary-education|primaria]] es la excepción hasta ahora: en una [[k-12|escuela]], el estudiantado de primero y segundo grado que registró al menos 10 minutos semanales durante 6 semanas superó a sus pares de baja dosis (g = 0.56), un contraste de dosis y no un ensayo ([[burns-ai-tutor-reading-growth-2026|Burns y Morton (2026)]]).

**La práctica de lectura en voz alta con un oyente de ASR llegó a una prueba estatal a escala de distrito.** En un distrito de Arkansas con alta pobreza, 410 estudiantes de K-2 en 41 aulas impartidas por 18 docentes voluntarios usaron LitLab, que transcribía la lectura oral e informaba de la precisión y la velocidad. El estudiantado emparejado obtuvo 0,38 desviaciones estándar más en la prueba estatal de alfabetización de primavera tras casi 14 semanas con aproximadamente la mitad de la dosis prevista, aunque los voluntarios y la adhesión de las familias dejan abierta la selección ([[liu-asr-reading-tool-listening-at-scale-2026|Liu y Uncapher, 2026]]).

La prueba más grande de un [[intelligent-tutoring|tutor de lectura con IA]] hasta la fecha es un estudio de dosis-respuesta, no un ensayo. En Irlanda del Norte, 5.004 estudiantes de P3, P5, P7 y Year 8 usaron Amira Learning en 114 escuelas. La mejora en la propia medida de lectura de la plataforma pasó de un tamaño del efecto de 0,06 por debajo de 10 minutos semanales a 0,45 con 30 minutos o más. Una comparación emparejada de 778 pares situó la diferencia del nivel superior en 0,25. Solo el 7,03% del estudiantado alcanzó la dosis prevista, y todas las medidas procedían del interior de la plataforma, así que la curva describe la práctica con las tareas de Amira tanto como el crecimiento lector ([[afonso-reading-with-ai-northern-ireland-2026|Afonso y Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes y sus colegas (2026)]] probaron si un [[conversational-ai|chatbot]] ayuda a quienes leen en un experimento preregistrado con 344 estudiantes de Year 10 en siete escuelas secundarias inglesas. Cada estudiante leyó dos pasajes de historia con un LLM, con toma de notas o con ambos; tres días después, la toma de notas por sí sola superó al LLM en retención literal (d = 0.44), comprensión (d = 0.38) y recuerdo libre (d = 0.21). LLM + notas recuperó parte del terreno en las dos primeras pero no en el recuerdo libre (beta = -0.08, p = .854). El estudiantado valoró el LLM como más fácil, más útil y más agradable mientras obtenía puntuaciones más bajas, y el 25.63% de quienes estaban en la condición combinada copió más del 70% de su redacción en sus notas.

**La alfabetización fundacional temprana es un problema de diseño distinto.** Una guía Fab AI de 2026 sostiene que un tutor de lectura con IA debe conocer la correspondencia sonido–símbolo de la lengua meta, introducir los sonidos en una secuencia validada y ofrecer texto decodificable, capacidades que las herramientas generales de lectura y los [[benchmark|puntos de referencia]] existentes sobre tutoría con IA en gran medida no evalúan ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo y Davidson, 2026]]).

## Concepciones erróneas

- **«Una puntuación de legibilidad dice si un texto es adecuado.»** Una puntuación mide rasgos superficiales; la comparación de CLARA con FKGL y los rasgos de procesamiento de Clark et al. muestran cuánto de la dificultad deja fuera.
- **«El texto generado por IA es más fácil porque se genera para un nivel.»** La evidencia apunta en sentido contrario para la salida de los modelos: los modelos de frontera usan en exceso construcciones asociadas con un coste de comprensión.
- **«Leer con IA es una sola conducta.»** La escala AIR encuentra cuatro motivos distintos, y predicen tipos de uso diferentes.
- **«Si la IA puede reescribir el texto, el nivel de lectura deja de importar.»** La diferenciación cambia el apoyo en torno a un pasaje más que la complejidad estructural del pasaje, que es una intervención distinta de bajar su nivel.
