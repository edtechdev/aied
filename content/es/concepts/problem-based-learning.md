---
title: Aprendizaje basado en problemas
created: "2026-09-28T20:10:47-04:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
translation_of: concepts/problem-based-learning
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
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Aprendizaje basado en problemas (ABP)** — una pedagogía centrada en quien aprende en la que el estudiantado adquiere conocimientos y capacidades trabajando para comprender y resolver un problema realista, a menudo mal estructurado, con un facilitador que guía la indagación en lugar de impartir instrucción. En la era de la IA, los rasgos estructurales del ABP — indagación impulsada por el problema, [[collaborative-learning|construcción colaborativa del conocimiento]], facilitación en lugar de instrucción y [[reflection|reflexión metacognitiva]] — han emergido como las mismas condiciones bajo las cuales la integración de la [[generative-ai|IA generativa]] resulta educativamente productiva en lugar de sustitutiva.

## Preguntas para reflexionar

- En el aprendizaje basado en problemas, el *problema* es el motor del [[curriculum-design|currículo]], no una ilustración de contenidos enseñados en otro lugar. ¿Recuerda alguna vez en que aprendió algo en profundidad porque estaba resolviendo primero un problema real?
- Los rasgos del ABP (indagación impulsada por el problema, colaboración, facilitación, reflexión) son exactamente las condiciones bajo las cuales la IA se convierte en un socio productivo y no en un atajo. ¿Por qué podría ser así?
- La IA rompe el vínculo entre un artefacto entregado y el esfuerzo que lo produjo: el problema del «artefacto como indicio indirecto». ¿Cómo ayuda evaluar el proceso y no solo el producto, y qué hace que evaluar el proceso sea [[assessment|difícil]]?
- El ABP nació en la educación médica en parte porque la competencia profesional exige juicio adaptativo, no ejecución rutinaria. ¿Cuál es la diferencia entre ambos, y cómo cambia la IA aquello para lo que formamos?
- Si una IA puede ahora poner «problemas perversos» y casos complejos del mundo real al alcance de más estudiantes, ¿qué podría perderse cuando el reto se vuelve más fácil de alcanzar?
- ¿Dónde debería una IA en un entorno de ABP trazar la línea entre dar un problema, una pista o una respuesta? ¿Qué determina cuál es la decisión correcta en cada momento?

## Introducción

El ABP nació en la educación médica (Universidad McMaster, década de 1960) y desde entonces se ha extendido por las [[medical-education|profesiones de la salud]], la ingeniería y la [[k-12|educación K-12]]. Quien aprende asume la responsabilidad de diagnosticar sus necesidades de aprendizaje, identificar recursos y construir soluciones, mientras que el facilitador andamia el proceso. La tesis distintiva del ABP es que el *problema* es el motor del currículo: no una ilustración de contenidos enseñados en otro lugar, sino el contexto en el que se aprende el contenido.

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi y van der Merwe (2026)]] ofrecen una comparación directa: diez chats basados en problemas sostuvieron el diálogo y llegaron a una explicación más profunda, mientras que treinta chats procedimentales estructurados colapsaron en pregunta-respuesta-gracias y se agotaron.

## El ABP en la era de la IA

La [[research-methods-aied|investigación]] muestra que el ABP se ha convertido en un punto focal para pensar la integración productiva de la IA.

- **Las condiciones estructurales del ABP hacen productiva la integración de la IA.** [[pbl-structural-conditions-ai-2026|Rowe (2026)]] sostiene que los rasgos centrales del ABP — indagación impulsada por el problema, construcción colaborativa, facilitación, reflexión [[metacognition|metacognitiva]] — son exactamente las condiciones bajo las cuales la IA funciona como socio en el [[educational-development|desarrollo profesional]] en lugar de como un atajo para eludirlo. La alineación es estructural, no retrospectiva: el ABP se diseñó en torno a estas condiciones antes de que existiera la IA, arraigado en el reconocimiento de que la competencia profesional exige juicio adaptativo y no ejecución rutinaria.
- **La IA eleva el techo de complejidad de los problemas.** El mismo argumento sostiene que la IA amplía qué categoría de problema puede abordar el ABP, poniendo los «problemas perversos» y los casos complejos del mundo real al alcance de estudiantes que antes no podían llegar a ellos.
- **El problema del artefacto como indicio indirecto.** La IA rompe el vínculo entre un artefacto entregado y la [[student-engagement|implicación]] que lo produjo — un problema que el ABP está bien situado para abordar porque evalúa el *proceso* y la comprensión demostrada, no solo el producto. Esto conecta el ABP con la [[authentic-assessment|evaluación auténtica]] y la [[process-oriented-assessment|evaluación orientada al proceso]], y con la literatura sobre la [[cognitive-offloading|dependencia excesiva]].

El metaanálisis de tres niveles que agrupa el ABP apoyado en IA generativa con el aprendizaje basado en proyectos mantiene el desempeño en producto y solución en un modelo separado precisamente porque mide la producción colaborativa humano-IA y no el aprendizaje interiorizado, y esa estimación es la mayor que reportan los revisores (g = 1,958) aunque se apoya en solo seis estudios y conlleva un intervalo de predicción aproximado del 95% de [−0,740; 4,656] que cruza el cero — la forma [[quantitative-research|cuantitativa]] de la cautela sobre el artefacto como indicio indirecto expuesta arriba ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]).

- **ChatGPT como [[scaffolding|andamiaje adaptativo]].** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra et al. (2026)]] muestran ChatGPT integrado como andamiaje adaptativo dentro de un marco de ABP mejorado con IA para mejorar el [[critical-thinking|pensamiento crítico]] y el [[personalized-learning|aprendizaje personalizado]] en K-12 (120 estudiantes de octavo curso). Esto trata la IA como un apoyo dentro del ABP y no como una máquina de respuestas.
- **Un agente que inyecta controversia puede contrarrestar el pensamiento de grupo.** Un agente de IA generativa que intervino en tres momentos fijos de una sesión de ABP interprofesional introdujo perspectivas controvertidas, y el estudiantado informó de que rebatirlo le daba una forma socialmente permisible de hablar, con el desacuerdo estimulando la reflexión incluso cuando rechazaban las respuestas del agente ([[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]]).
- **Evidencia cuasiexperimental desde la formación inicial del profesorado.** [[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen y Osman (2026)]] compararon un módulo CTD-PBL de ocho semanas apoyado en IA con la instrucción convencional en 130 futuros docentes de [[physics-education|física]] de tercer año (65 por condición), con DeepSeek usado a través de plantillas de prompt específicas de tarea como andamiaje acotado — generación de ideas de clase, organización de recursos, comparación de explicaciones, indicaciones para la [[feedback|retroalimentación]] entre pares y planificación de revisiones — y con toda salida de IA obligada a superar una verificación de precisión de contenido, adecuación pedagógica, viabilidad y [[ethics|ética]] antes de entrar en un artefacto instruccional. El grupo del módulo reportó un [[tpack|TPACK]] posterior a la prueba más alto (M = 4,04 frente a 3,40; d = 1,02) y una [[problem-solving|resolución colaborativa de problemas]] percibida más alta (M = 3,62 frente a 3,05; d = 0,88), y los mayores efectos de interacción recayeron en la construcción compartida de conocimiento y la regulación social — precisamente las dimensiones del proceso colaborativo que el argumento estructural anterior predice que la IA debería reforzar y no eludir. Los autores son explícitos en que la IA no se aisló como variable independiente: el cambio diferencial se atribuye a toda la condición de tareas basadas en problemas, colaboración estructurada, andamiaje del [[teacher-role|docente]], [[peer-assessment|retroalimentación entre pares]] y revisión reflexiva, y ambos resultados fueron percepciones [[self-report-measures|autoinformadas]] y no práctica observada.
- **Marcos de uso responsable.** [[learn-framework-responsible-genai-pbl-2026|Uden y Hwang (2026)]] proponen el marco **LEARN**, informado por la neurociencia ([[lifelong-learning|aprendizaje a lo largo de la vida]], implicación, procesamiento activo, reflexión, diseño basado en la neurociencia), para fundamentar éticamente el uso de la IA generativa dentro del ABP, contrarrestando la [[cognitive-offloading|dependencia cognitiva]] y la erosión de la integridad.
- **Implementaciones de dominio.** Los marcos de ABP para la [[engineering-education|ingeniería biomédica]] usan IA generativa para el resumen y el apoyo a la programación con paquetes de replicación ([[pbl-biomedical-engineering-genai-2026|Nnamdi et al. 2026]]); el ABP apoyado en IA mejora el [[computational-thinking|pensamiento computacional]] en [[educational-robotics|robótica]] ([[ai-pbl-computational-thinking-2026|ABP apoyado en IA para el pensamiento computacional]]); y los pacientes virtuales habilitados por IA generativa apoyan los tutoriales de anamnesis médica ([[genai-simulate-patient-history-pbl-2026|Mool et al. 2026]]).
- **Síntesis de la evidencia.** [[educators-engagement-ai-pbl-review-2026|Amdan et al. (2026)]] [[meta-analysis-systematic-review|revisan sistemáticamente]] 50 estudios (2015–2024) sobre la implicación del profesorado con la IA en el ABP dentro de un marco de [[human-ai-collaboration|interacción persona-computadora]].
- **IA generativa en el ABP basado en escenarios.** [[genai-scenario-based-healthcare-education-2026|Neto y colegas (2026)]] incluyen el aprendizaje basado en problemas entre los enfoques basados en escenarios de su revisión sistemática sobre la IA generativa en la educación sanitaria, y encuentran que el [[prompt-engineering|diseño de prompts]] funciona como especificación instruccional y que la colaboración híbrida humano-IA supera a los enfoques totalmente automatizados. La revisión subraya la necesidad de una mayor alineación del contenido generado con los marcos instruccionales y de prácticas de prompting más reproducibles en contextos de ABP.
- **La retirada por etapas convierte la elección final en una tarea de juicio.** En [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez et al. (2026)]], 105 estudiantes de segundo año de ingeniería usaron IA generativa para explorar un problema y construir prototipos, y después eligieron una solución con las herramientas deliberadamente restringidas y los criterios fijados de antemano. Los autores atribuyen a esa restricción, y no a la herramienta, la evaluación crítica resultante.

- **La IA puede asumir la transmisión de conocimiento del tutor, pero no la regulación social del aprendizaje grupal.** En un cuasiexperimento de farmacología de cuatro semanas, [[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty y Rao (2026)]] encontraron que el ABP mediado por IA igualó las ganancias académicas del grupo con facilitación humana (p entre grupos = 0,474), mientras que los grupos con facilitación humana conservaron ventajas en dinámica de grupo (26,51 frente a 24,74, p = 0,035) y en pensamiento crítico (14,75 frente a 13,09, p < 0,001).

La evidencia de puntuaciones de examen se suma ahora a esos argumentos de diseño, en un diseño que no puede aislar la IA. En un estudio autocontrolado con 121 estudiantes de cuarto año de medicina de urgencias, las puntuaciones del examen final en dos fases de enseñanza fueron 68,97 con ABP asistido por ChatGPT frente a 60,23 antes de él, una diferencia de medias de 8,74 (IC del 95% 7,16–10,31), y la tasa de aprobados subió del 55,4% al 78,5% ([[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng et al., 2026]]). Los autores son explícitos en que el ABP y ChatGPT entraron juntos, en un orden fijo y sobre temas distintos, así que la ganancia corresponde a toda la condición y no al modelo.

## El ABP frente a pedagogías relacionadas

El ABP está estrechamente relacionado con el [[project-based-learning|aprendizaje basado en proyectos]] — ambos están centrados en quien aprende y se guían por el problema o el contexto —, pero el ABP se centra en un *problema* mal estructurado cuya solución exige indagación y construcción de conocimiento, mientras que el aprendizaje basado en proyectos se centra en producir un *artefacto* o proyecto tangible. El ABP también es afín al aprendizaje basado en casos y al [[inquiry-based-learning|aprendizaje basado en la indagación]], que comparten la estructura impulsada por el problema y liderada por la facilitación. El argumento estructural a favor de una integración productiva de la IA se aplica a cualquier pedagogía que comparta estos rasgos, no solo al ABP.

[[case-based-learning|El aprendizaje basado en casos]] es el vecino más cercano: parte de un caso preparado y de un objetivo instruccional definido, mientras que el ABP deja el problema más abierto y la indagación dirigida por el estudiantado.

## Por qué el ABP importa para la integración de la IA

Como el ABP pone en primer plano el proceso, la colaboración y la comprensión demostrada por encima de la producción de artefactos, es un hogar natural para el [[ai-literacy|uso responsable de la IA]]: el estudiantado aprende *con* la IA como socio y no *de* la IA como sustituto. El papel del facilitador y el diseño del problema se convierten en las palancas que determinan si la IA apoya el aprendizaje o lo desplaza — las mismas preocupaciones sobre la [[human-in-the-loop-ai|supervisión humana]] y el diseño de la evaluación que reaparecen en todo el campo.

### Fracaso productivo y ABP

El [[productive-failure|fracaso productivo (FP)]] comparte con el ABP su núcleo [[constructivist|constructivista]] — los [[learners|aprendices]] abordan los problemas antes de la instrucción —, pero difiere en la estructura: el FP retiene deliberadamente la instrucción y el andamiaje hasta *después* de que quienes aprenden se esfuercen por generar soluciones, mientras que el ABP incorpora la facilitación a lo largo de todo el proceso. La literatura sobre FP en la era de la IA informa directamente de cómo debería comportarse la IA dentro de entornos basados en problemas: [[kim-ai-productive-failure-adult-2026|Kim et al. (2026)]] muestran que la IA debe preservar el [[desirable-difficulties|esfuerzo productivo]] con apoyo no directivo a lo largo de las fases del FP; [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al. (2025)]] demuestran que los [[intelligent-tutoring|tutores]] basados en [[llm|LLM]] pueden orientarse para retener las respuestas y propiciar múltiples intentos de solución; y [[rhaimi-productivemath-2025|ProductiveMath]] usa la IA para ayudar a diseñar problemas de FP/ABP de alta calidad. La pregunta de diseño — cuándo debe la IA dar un problema, una pista o una respuesta — es compartida por ambas [[pedagogy|pedagogías]].

## Implicaciones para la práctica

El profesorado puede fijar los criterios de evaluación antes de que el estudiantado abra la IA y retirar la herramienta para la selección final, de modo que elegir entre soluciones candidatas se convierta en la tarea evaluada y no en la generación de una de ellas.

El profesorado puede asignar a un facilitador la responsabilidad explícita de la dinámica de grupo y el pensamiento crítico cuando una IA asume la transmisión de contenidos, ya que esos fueron los resultados que no igualaron la condición mediada por IA en el ensayo de farmacología.

Quienes diseñan materiales didácticos pueden acotar el asistente con plantillas específicas de tarea y un paso de verificación, de modo que las ideas de clase, los recursos o las explicaciones generadas deban superar controles de precisión, adecuación pedagógica y viabilidad antes de entrar en un artefacto.

Quienes diseñan evaluaciones pueden puntuar el registro de indagación, los prompts, las revisiones y los intentos sucesivos, en lugar de solo el producto entregado, porque un artefacto pulido ya no muestra el esfuerzo que lo produjo.

Quienes diseñan currículos pueden incorporar tareas de construcción compartida de conocimiento y de regulación social en la secuencia grupal, ya que el estudio de futuros docentes de física encontró sus mayores efectos en esas dimensiones del proceso.

Quienes desarrollan al profesorado pueden formar a los facilitadores para juzgar cuándo el asistente debe ofrecer un problema, una pista o una respuesta, apoyándose en los hallazgos sobre fracaso productivo según los cuales el apoyo no directivo preservó el esfuerzo productivo.

## Concepciones erróneas

- **«Los resultados del ABP deberían agruparse con los del aprendizaje basado en proyectos.»** El metaanálisis de tres niveles mantiene el **rendimiento de producto y de solución en un modelo separado** precisamente porque mide la **colaboración persona-IA** y no el razonamiento propio de quien aprende. Agruparlos atribuiría al estudiante un artefacto producido conjuntamente.
- **«Las ganancias colaborativas son un efecto secundario de usar IA.»** Un estudio encontró una mayor resolución colaborativa de problemas percibida (**M = 3,62 frente a 3,05, d = 0,88**) y una resolución compartida de problemas (**3,40, d = 1,02**), con **los mayores efectos de interacción en la construcción compartida de conocimiento y la regulación social**, las dimensiones del proceso colaborativo que el diseño predice. El mecanismo es la colaboración estructurada, no la herramienta.
- **«El ABP con IA ahorra sobre todo tiempo al facilitador.»** Las ganancias medibles están en la calidad del proceso, en dimensiones que solo existen cuando la estructura del grupo está diseñada para ellas. Una implementación de ABP que añade IA sin estructurar la construcción compartida de conocimiento no debería esperar el mismo efecto.
