---
title: "Educación primaria"
type: concept
pedagogy: [scaffolding, game-based-learning, self-regulated-learning, social-emotional-learning]
technology: [adaptive-learning, intelligent-tutoring, conversational-ai, generative-ai]
level: [primary education, k 12]
confidence: medium
connected_concepts: [developmental-psychology, math-education, reading-education, writing-education, digital-divide, equity-in-ai-education, teacher-role, curriculum-design, privacy, assessment]
connected_articles: [guo-ai-literacy-developmental-paces-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yim-ai-literacy-primary-schools-review-2025, barokah-ai-elementary-science-review-2026, karampa-students-game-designers-ai-literacy-2026, llm-comparative-judgment-writing-screening-2026, melo-llm-classroom-observation-teach-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, tutor-case-bench-challenging-behaviors-2026, llm-simulating-student-scientific-thinking-2026, ai-elementary-language-education-review-2026, age-tiered-ai-literacy-guidebooks-2026]
created: "2026-11-15T10:10:19-05:00"
updated: "2026-12-17T04:24:11-05:00"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-15"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
translation_of: concepts/primary-education
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Síntesis:** La IA en la educación primaria se usa principalmente para diferenciar la práctica en la alfabetización temprana y la aritmética, para redactar materiales para el profesorado y para dar a los niños algo a lo que hacer preguntas. Los estudios mejor controlados muestran ganancias pequeñas que dependen de la orquestación del [[teacher-role|docente]] más que del modelo, y un ensayo diseñado para aislar la [[adaptive-learning|adaptatividad]] no encontró ninguna ventaja en ella. Esta página abarca lo que la evidencia respalda en tutoría, lectura, escritura y [[ai-literacy|alfabetización en IA]], y por qué el despliegue a nivel de clase cambia lo que significa una buena práctica entre los cinco y los once años.

## Preguntas para reflexionar

- Un sistema de tutoría eleva las puntuaciones de las palabras enseñadas pero no el vocabulario estandarizado. ¿Por qué resultado debería pagar una escuela?
- En un ensayo de segundo grado, el tutor adaptativo no rindió mejor que la secuencia fija. Si la adaptatividad no es el ingrediente activo, ¿cuál lo es y cómo lo comprobaría?
- En un estudio, los niños [[trust|confiaron]] en un chatbot casi tanto como en un docente o en un amigo. ¿Qué cambiaría en su aula si diera por sentado ese nivel de confianza?
- La mayoría de los despliegues en primaria son a nivel de clase: una pantalla compartida, un docente escribiendo instrucciones y niños observando. ¿Qué hace posible eso que los dispositivos para todos no permiten?

## Introducción

La educación primaria abarca aproximadamente de los cinco a los once años, cuando los niños aprenden a decodificar texto, a razonar con números y a trabajar en un aula con un adulto. La IA llega a esta franja mediante software de práctica que se ajusta a las respuestas del niño, herramientas para el docente que redactan planes y [[feedback|retroalimentación]], y [[conversational-ai|agentes conversacionales]] a los que los niños se dirigen directamente. El tercero tiene la evidencia más débil y la exposición más directa.

Los niños tienen habilidades limitadas con el teclado, una [[metacognition|metacognición]] en desarrollo y una fuerte tendencia a tratar un sistema fluido como una persona con conocimientos. Las aulas tienen menos dispositivos que niños, así que la unidad realista es una estación, una pantalla compartida o un flujo de trabajo mediado por el docente, más que un tutor por alumno. Los adultos también cargan con una responsabilidad legal y de desarrollo que ningún contrato con un proveedor transfiere.

## Qué puede sostener la base de evidencia

- **La literatura es amplia pero superficial.** [[ai-elementary-language-education-review-2026|Hamasha, Boulhrir y Tiernan]] revisaron 31 estudios sobre [[language-learning|enseñanza de lenguas]] en primaria. La [[speaking-and-presentation|expresión oral]], la alfabetización y el vocabulario recibieron la mayor atención. Pocos estudios abordaron la gramática, la comprensión auditiva o la lengua de signos, y la mayoría usó [[qualitative-research|métodos cualitativos]] o [[mixed-methods-research|métodos mixtos]] sin especificar el grado. Un centro que elige una actividad de comprensión auditiva para primer grado debería buscar evidencia sobre esa habilidad y ese grupo de edad.

- **El ensayo de lengua primaria más sólido es modesto.** Una [[meta-analysis-systematic-review|revisión de alcance]] de 119 informes sobre herramientas mediadas por IA en inglés de primaria incluyó un [[rct|ensayo aleatorizado]] por conglomerados con 217 estudiantes de segundo grado [[multilingual-learning|aprendices de inglés]]. Encontró un tamaño del efecto de .38 en las palabras enseñadas y efectos no significativos en el vocabulario estandarizado y la [[reading-education|comprensión lectora]] ([[li-zhou-ai-tools-primary-english-scoping-review-2026|Li y Zhou, 2026]]).

- **Una plataforma personalizada de fracciones no superó la enseñanza ordinaria.** A lo largo de cinco días, el grupo de práctica habitual obtuvo ganancias significativamente mayores en comprensión de fracciones que el grupo de Mathbot. La muestra final fue de 22 estudiantes tras la atrición y la eliminación de valores atípicos, y el grupo de comparación estaba un grado por debajo del grupo de tratamiento ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman, 2024]]).

- **Los efectos agrupados de la tutoría son pequeños y frágiles.** Un metaanálisis de 18 experimentos y 11 [[intelligent-tutoring|sistemas de tutoría inteligente]] en escuelas estadounidenses de K-12 encontró g = 0.271. Los efectos se mantuvieron en g = 0.266 en primaria, cayeron a g = 0.146 en estudios que incluían escuelas de [[rural-education|zonas rurales]] y bajaron a un g = 0.110 no significativo más allá de los seis meses ([[leite-its-k12-meta-analysis-2025|Leite et al., 2025]]).

El efecto promedio es positivo, pequeño y sensible al contexto, la duración y el resultado elegido.

## Tutoría y práctica adaptativa

- **La adaptatividad por sí sola no aportó nada.** Un experimento de campo dio a 132 estudiantes de segundo grado 30 minutos con una de dos versiones del mismo tutor de [[math-education|matemáticas]], idénticas en contenido, interfaz, retroalimentación y pistas. Solo difería la selección de tareas. Las puntuaciones del postest no difirieron, F(1, 124) = 0.32, p = .574, y tampoco lo hicieron el esfuerzo o el disfrute declarados ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner y Schmalfeldt, 2026]]).

- **La formación, no el sistema, produjo la ganancia.** En 19 clases de escuelas públicas brasileñas, el alumnado enseñado por docentes formados superó a los controles tanto en la condición de formación (15.15 puntos) como en la de formación más sistema (12.31). Añadir el sistema no produjo ninguna ganancia adicional, −4.33, IC del 95 % [−17.29, 7.23], y el profesorado dijo que fotografiar el trabajo y corregir los errores de reconocimiento añadía tiempo ([[rodrigues-aied-unplugged-numeracy-2026|Rodrigues et al., 2026]]).

- **La dosis siguió el crecimiento lector, y la dosis era una decisión del docente.** En una escuela concertada, los estudiantes de primero y segundo grado se clasificaron por minutos registrados en grupos de dosis alta, baja y nula. La dosis alta superó a la baja en g = 0.56; la alta frente a la nula alcanzó g = 0.65 pero p = .026, fuera del umbral corregido de .025. El alumnado por debajo del percentil 25 mostró g = 0.89 ([[burns-ai-tutor-reading-growth-2026|Burns y Morton, 2026]]).

El sistema nunca es todo el tratamiento. Un docente decide quién lo usa, durante cuánto tiempo y qué ocurre cuando falla.

## Lectura, escritura y retroalimentación

- **La retroalimentación mejoró la escritura cuando el profesorado la comentó.** eRevise dio al alumnado de quinto y sexto grado [[ai-feedback-quality|retroalimentación automatizada]] sobre el uso de evidencia en la [[writing-education|escritura argumentativa]]. En 34 docentes y 609 estudiantes de ocho parroquias de Luisiana, las puntuaciones de las características mejoraron con la retroalimentación sola, y las aulas en las que el profesorado respondió de forma sustantiva mejoraron más. Las explicaciones conceptuales del uso de evidencia pasaron del 18.1 % al 41.9 % ([[correnti-erevise-validity-argument-formative-assessment-2026|Correnti et al., 2026]]).

- **La retroalimentación adaptativa superó una guía genérica bien elaborada.** En un experimento intra-sujeto prerregistrado, 155 estudiantes alemanes de quinto y sexto grado revisaron seis planes breves, tres con retroalimentación de un LLM sobre su propio texto y tres con guía escrita por expertos equiparada en estructura, tono y longitud. La calidad mediana de los planes pasó de 2 a 3 con la guía genérica y de 2 a 5 con la retroalimentación adaptativa ([[ai-feedback-adaptivity-children-plans-2026|Sukjaitham et al., 2026]]).

- **Un programa de escritura con [[generative-ai|IA generativa]] de nueve semanas movió lo afectivo, no la profundidad.** Con 301 estudiantes de quinto y sexto grado del este de China asignados por clase, el programa elevó el yo ideal de escritura en segunda lengua y la flotabilidad académica y mejoró el uso de la lengua. No movió la [[mindset|mentalidad de crecimiento]], el compromiso cognitivo o metacognitivo ni la organización, y los efectos fueron pequeños: η² parcial de .030 para la [[motivation|motivación]] y de .014 para el uso de la lengua ([[genai-writing-program-primary-l2-motivation-engagement|Lu et al., 2026]]).

- **Cribar la escritura con comparaciones entre modelos superó a la puntuación por rúbrica a escala.** Siete LLM juzgaron la escritura informativa de los cursos 3.º a 6.º por pares y no contra puntuaciones absolutas de rúbrica; las puntuaciones convergieron con las valoraciones de los investigadores (r = .59–.73), la media de las puntuaciones de tres oleadas clasificó la competencia en inglés como lengua extranjera con un AUC = .82–.86, y los modelos más caros apenas añadieron [[assessment-validity|validez]] ([[llm-comparative-judgment-writing-screening-2026|Mercer y Reed, 2026]]).

La retroalimentación contingente sobre el propio intento del niño logra lo que una guía genérica no puede, y la ganancia crece cuando un adulto retoma lo que la retroalimentación planteó.

## Alfabetización en IA y el uso propio de chatbots por parte de los niños

- **Los niños confían rápidamente en un chatbot bien comportado.** Sesenta y tres niños de 6 a 14 años usaron un chatbot acotado por tema en una escuela pública estadounidense. El 52 % confiaba en general en sus respuestas, el 35 % confiaba en él como en un docente o un amigo y alrededor de un tercio le haría confidencias. Los niños comprobaban la credibilidad con preguntas cuyas respuestas ya conocían ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed y Martin, 2025]]).

- **El conocimiento sobre la IA crece con la edad; el juicio de seguridad no.** Entre 71 niños de 10 a 16 años, el conocimiento fundacional de la IA aumentó con la edad, β = 0.17. Las valoraciones de cuán importante es la seguridad de la IA (M = 2.51) y de cuán segura es ahora (M = 2.77) se agruparon cerca del punto medio de una escala de cuatro puntos, sin efecto de la edad. Un niño de 12 años razonó que «si son buenos amigos, no espía tanto» ([[children-ai-safety-misconceptions-2026|Leisten et al., 2026]]).

- **Enseñar sobre la IA produce grandes ganancias medidas.** Un metaanálisis de 16 estudios que enseñaban la IA en sí misma agrupó 57 tamaños del efecto de 3,837 estudiantes de K-12 en g = 0.892, con una heterogeneidad de I² = 94.68 %. Todos sus efectos fueron positivos, y un ajuste por los resultados nulos ausentes dejó la estimación agrupada significativa ([[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu et al., 2026]]).

- **Existe una escala de autoevaluación validada para los últimos años de primaria.** El Cuestionario de [[self-assessment|autoevaluación]] de Alfabetización en IA, de 15 ítems, abarca aprender sobre la IA, cómo funciona la IA y la vida con la IA para los grados 4 a 6, con CFI = .994 y alfa = .934. Sus autores afirman que mide la competencia percibida, no la demostrada ([[ai-literacy-self-assessment-questionnaire-primary-2025|Thianwan y Srikoon, 2025]]).

La alfabetización en IA aquí no es un [[curriculum-design|currículo]] hecho más simple. Un marco para un niño de nueve años y otro para uno de diecisiete difieren en especie: el aprendiz más joven necesita historias, [[metaphors-and-analogies|analogías]] y hacer cosas, mientras que el mayor puede criticar un sistema y dar cuenta de una decisión.

Los años de primaria son los que menos evidencia aportan de cualquier franja: cinco de 118 estudios revisados cubren la primera infancia y la primaria inferior, frente a veintisiete en la primaria superior, y ninguno de los nueve instrumentos validados registra el proceso de trabajo con la IA ([[guo-ai-literacy-developmental-paces-2026|Guo et al., 2026]]).

La edad cambia lo que un niño obtiene de la misma conversación: quince niños de seis y siete años a quienes se dio una tarea idéntica de cinco minutos en ChatGPT produjeron menos [[creativity|divergencia creativa]] que dieciséis adultos, y sus redes de control y de saliencia se activaron con menos fuerza ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al., 2026]]).

## Qué contiene la alfabetización en IA y qué miden los estudios

Una revisión de 2025 de 25 estudios empíricos de primaria completa el contenido de esa afirmación: el constructo que traza tiene cuatro hilos, y se enseñan en proporciones muy desiguales. [[yim-ai-literacy-primary-schools-review-2025|Yim y Su (2025)]] encontraron alfabetización digital para interactuar con la IA en 19 de los 25 estudios, [[computational-thinking|pensamiento computacional]] en 10, [[ethics|ética de la IA]] en 10 y alfabetización crítica de datos solo en 5.

Una unidad de programación, por tanto, alcanza uno de cada cuatro hilos. El hilo que permitiría a un niño de nueve años ver cómo los datos de entrenamiento moldean lo que dice un clasificador es el que la literatura mayormente omite. Yim y Su leen el patrón como un encuadre técnico que empuja las implicaciones sociales a un papel secundario.

Un diseño que alcanza varios hilos a la vez es posible. Niños de ocho a doce años construyeron un juego de escape sobre la desinformación, usando la IA para redactar propuestas e incluyendo en el juego un chatbot poco fiable, y la alfabetización en IA media subió unos 0,6 puntos en una escala de cinco, con las cinco áreas de DigComp mejorando ([[karampa-students-game-designers-ai-literacy-2026|Karampa et al., 2026]]).

La enseñanza sigue la lógica [[constructivist|construccionista]], pero con agentes en lugar de papel. Los agentes aparecieron en 15 de 25 estudios, los dispositivos centrados en software en 8 y las actividades sin conexión en 3; Teachable Machine, Jibo, Cozmo y Alexa permitieron a los niños entrenar un modelo sin escribir código. De los 16 estudios que nombran un marco, 8 usaron el construccionismo o el constructivismo y 6 el modelo ARCS. Los revisores cuestionan la secuencia habitual que enseña programación basada en reglas antes del aprendizaje basado en datos, ya que el [[machine-learning|aprendizaje automático]] pide al niño curar ejemplos en lugar de escribir reglas.

Lo que cuenta como evidencia es más delgado que lo que se enseña. Las encuestas aparecieron en 19 de 25 estudios, a menudo como ítems únicos sobre disposición o intención, y solo 15 de 25 informaron algún resultado de aprendizaje. Las entrevistas (11) y las [[rubrics|rúbricas]] de artefactos (8) fueron donde apareció la comprensión conceptual. Esta es la base bajo la escala de [[self-assessment|autoevaluación]] validada más arriba: un instrumento sólido para la competencia percibida, en una literatura que rara vez pone a prueba la competencia demostrada.

La recepción y el aprendizaje también piden preguntas distintas. En Taiwán, [[age-tiered-ai-literacy-guidebooks-2026|Wang, Chuang y Wu]] encontraron que el estudiantado de 9 a 12 años valoró una guía elemental de IA más favorablemente que el estudiantado mayor valoró otra edición tras unos 30 minutos de uso. La edad, la edición y la orientación docente variaban juntas. Un centro puede usar esas valoraciones para elegir actividades que pilotar y después comprobar qué puede hacer el alumnado por su cuenta.

Un mapa sistemático de la investigación en ciencias de primaria llega al mismo problema desde otro corpus. En 103 publicaciones indexadas en Scopus de 2023 a principios de 2026, [[barokah-ai-elementary-science-review-2026|Barokah, Hermita y Putra (2026)]] encontraron que los resultados se ampliaban hacia territorio afectivo y [[regulation|regulatorio]] mientras los resultados epistémicos seguían siendo escasos. Pocos estudios preguntaron si los niños podían separar la observación de la inferencia o juzgar los límites de una afirmación generada por IA. Su advertencia sobre la [[assessment|evaluación]] es específica de esta franja: las tareas de desempeño de la primaria superior producen explicaciones parciales, dibujos y gestos, y un evaluador que marca como incorrecta una respuesta productiva para el desarrollo elimina el valor [[formative-assessment|formativo]]. Los autores de ambas literaturas se concentran en China, Estados Unidos y Hong Kong, y la revisión de primaria añade una brecha de género, con los niños informando más confianza y disposición (Dai et al., 2020, según se informa en Yim y Su).

## Decisiones de diseño que importan en este nivel

Las [[simulating-students|ideas simuladas de estudiantado]] son una ayuda de planificación con un sesgo conocido: en 49 clases de ciencias, las ideas generadas por LLM excedieron el alcance de conocimiento y el nivel de lectura del grado objetivo con más frecuencia en las clases de primaria y secundaria, y un prompt explícito de nivel de grado reparó la mayoría de los modelos ([[llm-simulating-student-scientific-thinking-2026|Nguyen y Cao, 2026]]).

- **Despliegue a nivel de clase, no de dispositivo.** Una pantalla compartida con un docente escribiendo instrucciones mantiene la salida dentro de la revisión adulta, y un flujo mediado por el docente puede llegar a estudiantes que nunca tocan la herramienta. El diseño brasileño sin conexión es el caso más claro: papel y lápiz para los niños, una cámara y un servidor para el docente.

- **Cuente el trabajo de verificación.** El profesorado del ensayo de aritmética valoraba las listas de ejercicios ya preparadas, pero señaló la fotografía, la espera y la corrección de errores de reconocimiento como el costo. La carga de trabajo se asoció negativamente con las ganancias, de forma más clara para la demanda mental, −2.569.

- **Mantenga el momento conductual en manos del adulto.** En 923 diálogos fundamentados en casos extraídos de la literatura sobre [[special-education|educación especial]], el más fuerte de 11 tutores cumplió una intervención documentada solo en el 43,3 % de los planes a largo plazo, y recurrió a la tranquilidad cuando el caso prescribía verificar primero el trabajo ([[tutor-case-bench-challenging-behaviors-2026|Park et al., 2026]]).

- **Forme antes de escalar.** Solo el 19.2 % de 302 docentes de primaria turcos encuestados tenía alguna formación en IA, y la formación y la frecuencia de uso fueron las variables asociadas de forma más consistente con percepciones favorables. La disposición (M = 3.98) iba muy por delante de la experiencia (M = 3.00) ([[cigerci-primary-teachers-perceptions-ai-mathematics-2026|Ciğerci y Uygun, 2026]]).

- **Un observador de IA es una entrada para el juicio profesional, no una evaluación.** En 12 vídeos de aulas de primaria puntuados con el marco TEACH Primary, ocho puntos finales de LLM discreparon de personas expertas certificadas por encima del 55 % de acuerdo exacto, las repeticiones variaron mucho y los modelos fiables fueron a menudo los menos exactos, porque dieron crédito a las señales verbales explícitas por encima de la [[self-regulated-learning|autorregulación]] sostenida del estudiantado ([[melo-llm-classroom-observation-teach-2026|Melo et al., 2026]]).

- **Proteja la frontera entre el conocimiento personal y el compartido.** Los planes de clase generados pueden parecer práctica validada colectivamente sin llevar ninguna garantía comunitaria. El riesgo recae con más fuerza sobre los novatos, cuyo conocimiento [[pedagogy|pedagógico]] del contenido aún se está formando ([[webb-pck-genai-2026|Webb et al., 2026]]).

- **Decida dónde viven los datos antes de elegir el modelo.** Un [[llm|modelo de lenguaje]] pequeño alojado en la escuela, de 1B a 13B parámetros, accesible solo en la red escolar con el tráfico saliente prohibido, cambia profundidad de razonamiento por [[privacy|privacidad]] arquitectónica. La prueba es si los líderes pueden explicar y controlar qué ocurre con los datos de los niños ([[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar e Iqbal, 2026]]).

- **Trate las habilidades, no el acceso, como la palanca de [[equity-in-ai-education|equidad]].** Entre 4,497 estudiantes de sexto grado en los Países Bajos, la alfabetización digital, y no la intensidad del uso de IA, medió el vínculo entre el origen y el [[learning-gains|rendimiento]] ([[ai-divide-ses-personality-primary-education-2026|Wang et al., 2026]]).
- Ocho docentes de primaria de Corea del Sur con escasa formación en ciencias de la computación se reunieron quincenalmente durante seis meses y pasaron de seleccionar herramientas a construir sus propios generadores de cuestionarios, aplicaciones de recolección de datos y compañeros de conversación ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]). Describieron la formación tecnológica puntual como algo a lo que no volvían después, y atribuyeron el cambio a pequeñas experiencias de éxito y a un espacio estable donde llevar el trabajo inacabado.

**La formulación de prompts es la brecha de alfabetización que aparece primero.** Niños de siete a doce años en un taller en línea de cinco días entrenaron modelos en Teachable Machine, crearon medios con herramientas generativas y discutieron las implicaciones sociales de la IA, y la dificultad recurrente fue la especificación: no podían decir lo que querían con la precisión suficiente para que una herramienta actuara sobre ello ([[famaye-children-ai-literacy-online-workshop-2026|Famaye, Abimbade y Adisa, 2026]]). Los autores leen esa dificultad como la sustancia de la alfabetización en IA a esta edad y no como un problema de usabilidad. Sus sesiones sobre sesgos no produjeron ningún hallazgo de sesgo, algo que conviene saber antes de citar el taller por un hallazgo de sesgo.

## Conexiones

La educación primaria se sitúa dentro de [[k-12]] y hereda sus problemas de [[educational-policy-ai|política]] y de capacidad docente, pero las restricciones del desarrollo son propias. La literatura adyacente de [[early-childhood-elementary-ai-education|primera infancia]] abarca el preescolar y los primeros años escolares, donde dominan el juego y el [[scaffolding|andamiaje]] adulto. La [[secondary-education|educación secundaria]] comienza hacia los once años, cuando los departamentos de asignaturas y los [[summative-assessment|exámenes]] sustituyen al aula de un solo docente.

## Implicaciones para la práctica

**Para el profesorado**

- Fije primero el objetivo de lengua o de matemáticas y luego elija la función de la herramienta. El apoyo de IA funcionó cuando entró en una tarea en lugar de sustituirla.
- Ejecute la práctica adaptativa como una estación breve y registrada, y revise los minutos por niño, no la adopción por clase.
- Pregunte a los niños qué es un chatbot y quién puede ver lo que escriben antes de dejar que usen uno.

**Para los líderes escolares**

- Presupueste el segundo y tercer año de cualquier decisión de alojamiento local: parches, copias de seguridad y el técnico responsable.
- Asigne un revisor con nombre a cada plan o conjunto de comentarios redactado por IA que circule, y programe el tiempo de revisión.
- Juzgue una herramienta de lectura o matemáticas con medidas estandarizadas y proximales a la vez.

**Para la investigación**

- Informe la dosis, la franja de grado y el apoyo a la implementación junto con los tamaños del efecto; la mayoría de los estudios de primaria omiten uno de los tres.
- Separe la herramienta del flujo de trabajo adulto en el diseño; los efectos de la formación y del sistema fueron indistinguibles en el ensayo que probó ambos.
- Mida el proceso, no solo las puntuaciones del postest. Los registros de preguntas, los registros de revisión y las rúbricas de diálogo capturan lo que las escalas [[self-report-measures|autodeclaradas]] no pueden.

## Concepciones erróneas

- **«Adaptativo significa mejor».** La adaptatividad nombra un mecanismo, no un resultado: el tutor de segundo grado que ajustaba la dificultad de las tareas dejó puntuaciones del postest estadísticamente indistinguibles de la secuencia fija, F(1, 124) = 0.32, p = .574.

- **«Una ganancia en los ítems que el programa enseñó prueba aprendizaje».** En el ensayo de inglés de primaria, la ventaja apareció en las palabras cubiertas por la intervención y desapareció en el vocabulario estandarizado y la comprensión lectora.

- **«Los niños reciben a los chatbots con un escepticismo saludable».** La confianza se formó rápido en el estudio anterior: una mayoría aceptó las respuestas del sistema y más de un tercio lo trató como un docente o un amigo.

- **«Los niños pequeños reciben una versión más fácil del mismo programa de alfabetización en IA».** Lo que cambia entre franjas es el tipo de tarea, no su dificultad: historias y hacer cosas al principio, crítica y rendición de cuentas después.
