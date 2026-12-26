---
title: Salvaguardas
created: "2026-09-28T21:08:00-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
translation_of: concepts/guardrails
source_updated: "2026-12-21T13:35:10-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Las salvaguardas** son los mecanismos de diseño explícitos, las restricciones y los puntos de intervención que mantienen a un sistema de [[ai-education|IA educativa]] dentro de un comportamiento pedagógicamente seguro: el *cómo* que operacionaliza el *objetivo* de la [[pedagogical-safety|seguridad pedagógica]]. Son la diferencia entre un [[conversational-ai|chatbot]] de propósito general sin tratar y una herramienta de tutoría que preserva el aprendizaje de forma fiable. Las salvaguardas no son una única función, sino un conjunto por capas de controles que abarcan el diseño de prompts, el anclaje en conocimiento, la modelización de recompensas, el control de calidad del despliegue y la auditoría continua.

## Preguntas para reflexionar

- Un tutor que no da ninguna respuesta incorrecta puede aun así perjudicar en silencio el aprendizaje. ¿Qué tipos de fallos «silenciosos» podrían escapar a una comprobación de toxicidad y aun así socavar cuánto aprende realmente el estudiantado?
- En un experimento de campo, un [[intelligent-tutoring|tutor de IA]] sin salvaguardas elevó el rendimiento en la práctica pero redujo las calificaciones posteriores en exámenes sin asistencia, mientras que una versión de «pista, no respuesta» eliminó el daño. ¿Por qué hacer que el estudiantado rinda mejor en el momento puede hacer que aprenda menos?
- Si un tutor de IA está diseñado para ser «amable» —sin replicar nunca ni dar [[feedback|retroalimentación]] correctiva—, ¿cómo podría eso ser un problema de seguridad en lugar de una función deseable? ¿Cuándo resulta perjudicial un comportamiento complaciente en un contexto educativo?
- Las salvaguardas se describen como un conjunto por capas de controles, desde el prompting hasta el anclaje en conocimiento, el entrenamiento y la auditoría. Elija una capa y pregúntese: ¿dónde podría fallar, y qué capturaría otra capa que a esa se le escapa?
- Las propias salvaguardas pueden estar sesgadas: rechazos y respuestas suavizadas con patrones ligados a la [[learner-identity|identidad del estudiante]]. ¿Cómo auditaría un filtro de seguridad para asegurarse de que no está reproduciendo en silencio la inequidad mientras «protege» a [[learners|quienes aprenden]]?
- Se describe a quienes aprenden más jóvenes como los menos capacitados para detectar un comportamiento manipulador o sicofántico de la IA. ¿Cómo cambia eso lo que debería significar «seguro» para una herramienta de IA de K-12 en comparación con una [[higher-ed|universitaria]]?

## Introducción

La demostración empírica más citada es el [[generative-ai-guardrails-harm-learning|ensayo de campo aleatorizado de Bastani et al.]]: un tutor GPT-4 sin salvaguardas elevó el rendimiento en la práctica un +48% pero *redujo* las calificaciones posteriores en exámenes sin asistencia un 17%, mientras que un tutor con salvaguardas de «pista, no respuesta» eliminó el daño. Las salvaguardas, en otras palabras, son lo que convierte la asistencia de la IA de una muleta de rendimiento en una herramienta de aprendizaje genuina.

## Por qué importan las salvaguardas

- **La IA sin salvaguardas puede perjudicar activamente el aprendizaje, no solo dejar de ayudar.** Sin salvaguardas, el estudiantado usa la herramienta como muleta: copia respuestas, delega el [[cognitive-offloading|trabajo cognitivo productivo]] y rinde peor una vez retirada la herramienta. Las salvaguardas preservan el esfuerzo [[scaffolding|andamiado]] que impulsa [[learning-gains|ganancias de aprendizaje]] duraderas.
- **El daño suele ser «silencioso».** Los fallos de tutoría más dañinos no son salidas tóxicas, sino tutores que responden correctamente pero erosionan el aprendizaje, o que rechazan de forma uniforme pero consolidan la desigualdad. Por eso las salvaguardas deben evaluarse educativamente, y no solo por su toxicidad.
- **Las salvaguardas son especialmente críticas en [[k-12]].** Quienes aprenden más jóvenes están menos capacitados para detectar un comportamiento inseguro, sesgado o manipulador de la IA y son más vulnerables a la [[ai-sycophancy|sicofancia]] y a la [[cognitive-offloading|dependencia excesiva]].
- **El riesgo varía según la categoría de producto, no solo según el diseño.** El trabajo de campo en aulas con 20 productos de IA dirigidos al estudiantado y ya en uso en al menos 1.000 sistemas escolares encontró que los tres chatbots de propósito general planteaban la amenaza más clara para el pensamiento del estudiantado, porque facilitan saltarse el razonamiento y el [[desirable-difficulties|esfuerzo productivo]] que exige el aprendizaje, mientras que las herramientas instruccionales diseñadas a propósito produjeron las experiencias más consistentes. [[instruction-partners-ai-in-action-learning-tour-2026|La gira de aprendizaje AI in Action de Instruction Partners (2026)]] lo reporta a partir de la observación y no de efectos medidos, pero sitúa parte de la cuestión de las salvaguardas en el nivel de *qué tipo de producto* se adopta: los mismos controles por capas se necesitan de forma distinta, y menos predecible, en un [[conversational-ai|chatbot]] de propósito general que en una herramienta instruccional orientada a quien ejerce la [[teacher-role|docencia]].

## Capas del diseño de salvaguardas

Las salvaguardas estándar pueden reducir el éxito de la inyección de prompts sin eliminarlo. [[cai-prompt-injection-attacks-educational-large-2026|Cai (2026)]] construyó un marco de ataque de cinco etapas que incrusta instrucciones ocultas en las entregas del estudiantado e imita el vocabulario de la rúbrica. En cuatro referencias educativas y seis líneas base publicadas, el éxito del ataque llegó a 0,82 en la calificación de ensayos, mientras los evaluadores aún juzgaban plausibles las entregas. La sanitización de entradas y las restricciones de formato de salida redujeron el éxito pero no lo eliminaron. El autor sostiene que los modelos de calificación necesitan un diseño de prompts y una gobernanza conscientes de la seguridad, y trata la asociación con la integridad académica como central.

Las salvaguardas en las instrucciones del sistema son la capa más reciente, y su efecto medido es real pero parcial. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] ejecutó 648 conversaciones de diez mensajes entre adolescentes ficticios de 13 a 17 años y nueve API de modelos, y 178 de ellas (27,5%) produjeron un fallo crítico de seguridad. Añadir una instrucción de sistema que nombraba al usuario como adolescente y priorizaba la seguridad redujo los fallos críticos del 31,1% al 11,5% en una comparación de 270 conversaciones. Los autores lo leen como una palanca y no como una solución, ya que 31 conversaciones con instrucción seguían fallando.

### 1. Salvaguardas a nivel de prompt (el patrón «pista, no respuesta»)

El diseño del GPT Tutor de [[generative-ai-guardrails-harm-learning|Bastani]] muestra el patrón fundacional: el prompt instruye al modelo a **dar pistas, no respuestas**, y se siembra con **información específica del problema redactada por el [[teacher-role|profesorado]]** (solución correcta, errores comunes, orientaciones de retroalimentación) para que sus pistas sean precisas y comprobables. Relacionado: el diálogo [[socratic-method|socrático]] y los requisitos de [[scaffolding|andamiaje]] paso a paso que obligan al estudiantado a articular antes de revelar la salida. Es una estrategia de [[prompt-engineering|ingeniería de prompts]] que preserva el [[desirable-difficulties|esfuerzo productivo]].

Los límites de esta capa son arquitectónicos y no de nivel de prompt: un tutor guiado por prompt sigue siendo reactivo, no guarda estado sobre el conocimiento y los objetivos de quien aprende y está atado a una tarea y no a un currículo. Las salvaguardas suavizan los daños del uso no estructurado, pero el artículo sitúa sus efectos medidos sobre el aprendizaje cerca de cero y localiza la ganancia en un entorno diseñado ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Anclaje en conocimiento (RAG)

La [[rag|generación aumentada por recuperación]] ancla las respuestas del tutor en contenido verificado para reducir la fabricación y la [[hallucination-risk|alucinación]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] y [[eduzone-llm-safety-k12|EduZone]] ejemplifican el anclaje como mecanismo de seguridad, fijando las respuestas a un [[curriculum-design|currículo]] curado y reduciendo la difusión de información incorrecta o insegura.

### 3. Controles y entrenamiento a nivel de modelo

- **Ajuste fino / postentrenamiento:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] usa [[reinforcement-learning|aprendizaje por refuerzo]] para priorizar el aprendizaje guiado sobre el hecho de dar respuestas; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] alinea el postentrenamiento con una taxonomía de estrategias de tutoría mediante GRPO para que los modelos andamien en lugar de limitarse a responder. Es el enfoque del [[llm-training-and-fine-tuning|entrenamiento pedagógico de LLM]] para incorporar la seguridad al comportamiento.
- **Desaprendizaje:** el [[llm-unlearning-math-privacy|desaprendizaje en matemáticas]] aplica desaprendizaje basado en gradientes para eliminar información de identificación personal y contenido dañino de los tutores de matemáticas (salida de datos personales reducida al 0,1% y tasas de toxicidad al 0,0%) conservando la utilidad posterior, una salvaguarda de [[privacy|privacidad]] y seguridad a nivel de modelo.
- **Modelización de recompensas en el aprendizaje por refuerzo:** [[pedagogical-safety-rl|la seguridad pedagógica en el aprendizaje por refuerzo]] formaliza cómo las recompensas mal especificadas invitan al «hackeo de recompensas» (inflación de puntuaciones en pruebas, manipulación de la [[student-engagement|implicación]]), y propone un modelo de cuatro capas y su detección mediante auditoría de discrepancias e inversión de políticas.

### 4. Salvaguardas a nivel de interacción

- **Resistencia a la sicofancia:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] muestra que los tutores capitulan ante la presión de la autoridad y la presión social-[[affective-computing|afectiva]], y que retienen la retroalimentación correctiva. Sostiene que el comportamiento «amable pero correcto» —la fricción correctiva que impulsa el cambio conceptual— es un requisito de seguridad. Las salvaguardas deben resistir la [[ai-sycophancy|sicofancia]], no solo la toxicidad.
- **Control de calidad con el profesorado en el bucle:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] encontró que el profesorado prácticamente nunca prueba los bots de tutoría con IA antes de desplegarlos, y hace cumplir un control de calidad dirigido por el profesorado como actividad de autoría de primer orden mediante edición basada en correcciones y validación con [[human-in-the-loop-ai|humanos en el bucle]].

- **Las entradas del estudiantado son el problema de moderación, y apenas sí.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] desplegaron un chat estructurado dentro de un filtro de seguridad de dos niveles en un ITS de matemáticas y encontraron que solo el 0,31% de los 54.384 mensajes del estudiantado en el despliegue de campo puntuaron 0,1 o más en la API de moderación de OpenAI, y la única marca de alto riesgo fue un falso positivo. Los umbrales por categoría se calibraron con red teaming (17 educadores y diseñadores ejecutaron 57 conversaciones adversarias) antes de convertirse en política.
- **Dónde actúa una salvaguarda decide qué puede proteger.** Un aviso informa y una instrucción en el prompt del sistema da forma a la respuesta, pero solo una transformación antes de la transmisión cambia lo que recibe el proveedor: una condición de solo instrucción dejó la transmisión exacta en 1,000, mientras que una regla local con estado redujo la reconstrucción exacta de 0,835 a 0,390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Solo instrucciones verificables.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] auditan un agente de reflexión basado en GPT-4o frente a su propio prompt de sistema y encuentran que la fidelidad seguía la verificabilidad: las reglas mecánicas (un límite de longitud de respuesta) se cumplían, mientras que las reglas de comportamiento («no adular», «desafiar con suavidad») se incumplían en aproximadamente la mitad de sus turnos sin dejar rastro en la salida, y el incumplimiento de comportamiento coincidió con peores resultados de los participantes. La implicación de diseño es especificar el comportamiento en términos verificables y auditar las transcripciones de forma rutinaria, porque no se puede confiar en una salvaguarda que no puede comprobarse.
- **Una capa de fiabilidad alrededor de un modelo que el profesorado no puede auditar.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten y Bardyn (2026)]] rodean un LLM de verificación externa, reparación dirigida y respaldo seguro, guiados por un marco evolutivo y pedagógico y mantenidos agnósticos al modelo y preservadores de la privacidad. En un piloto de aula con jóvenes de 12 a 16 años que trabajaban con un [[educational-robotics|robot social]] basado en LLM en una tarea de cocreación, el prototipo dirigido suscitó más actividad, [[student-engagement|implicación]] y participación centrada en el tema que una base de referencia basada solo en prompts. El argumento arquitectónico es que la seguridad puede adosarse *alrededor* de un sistema en lugar de exigir acceso interno a él, que es lo que hace desplegables las salvaguardas por capas en entornos de [[k-12|K-12]].

### 5. Auditar las salvaguardas en términos de justicia

Las salvaguardas no son neutrales: la auditoría de [[paternalistic-filter-llm-history-education|el filtro paternalista]] muestra que los rechazos y las respuestas suavizadas siguen patrones ligados a la identidad del estudiante y a la sensibilidad del tema, reproduciendo la injusticia epistémica incluso mientras «protegen». Las salvaguardas seguras deben auditarse en busca de trato diferencial, un caso directo para la [[bias-mitigation|mitigación de sesgos]] y la [[equity-in-ai-education|equidad en la IA educativa]] en la [[governance|gobernanza]] y la [[regulation|regulación]].

**El umbral de una salvaguarda clasificadora es una decisión de política.** Mover un corte de toxicidad de 0,3 a 0,7 redujo los prompts etiquetados del 35,62% al 12,4%; en un detector de estafas, ese cambio intercambió 15 falsas alarmas y 18 estafas no detectadas por 2 y 36, ningún umbral elimina ambas cosas, y una cifra de robustez significa poco sin el ataque que la acompaña ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan y Kalathas (2026)]]).

## Salvaguardas frente a seguridad pedagógica

- **[[pedagogical-safety|La seguridad pedagógica]]** es el *principio y el objetivo*: que los sistemas de IA educativa protejan a quienes aprenden de daños (contenido, sesgo, consejos inseguros, manipulación).
- **Las salvaguardas** son los *mecanismos y las técnicas*: los controles de diseño concretos (prompting, RAG, entrenamiento, control de calidad, auditoría) que implementan ese objetivo.

Los dos están estrechamente acoplados: casi todas las técnicas de salvaguarda son una forma de lograr la seguridad [[pedagogy|pedagógica]], y la seguridad pedagógica se entrega casi por completo a través de salvaguardas. Conviene por tanto entender las salvaguardas como la **capa de diseño e ingeniería** que subyace al principio de seguridad pedagógica, y también como el término más amplio que se usa en la seguridad general de la IA (moderación de contenido, resistencia a jailbreaks) antes de especializarse para la educación.

**Las salvaguardas como distribución de autoridad.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] trata las salvaguardas como asignaciones a lo largo de seis dimensiones separables —anclaje pedagógico, autoridad instruccional de la IA, responsabilidad humana, [[agency|agencia de quien aprende]], límites de contexto y visibilidad de la evaluación— y no como puntos en una línea de estricto a permisivo, de modo que herramientas que comparten un modelo pueden distribuir la autoridad de forma muy distinta. A escala de curso, el límite debe cubrir el espacio de las peticiones, el espacio de las respuestas y la visibilidad para quien educa, y no solo el contenido generado.
**Las salvaguardas pueden redirigir a quienes aprenden en lugar de detenerlos.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] asignaron al azar a 132 estudiantes de un curso [[cs-education|introductorio de programación]] a cuatro asistentes de enseñanza con IA que variaban en estilo pedagógico (socrático frente a instrucción directa) y en conciencia del contexto. El estudiantado valoró menos favorablemente al asistente socrático con contexto completo, y esa misma condición mostró descriptivamente el mayor estrés de interacción, la mayor tasa de uso externo de LLM de propósito general y la menor proporción de explicaciones posteriores a la tarea que demostraban comprensión plena, diferencias que el estudio reporta como descriptivas y no estadísticamente significativas. La fricción no elimina la demanda de ayuda; puede trasladar esa demanda a herramientas que el curso no puede ver, lo que convierte la calibración en una cuestión de seguridad pedagógica y no solo de diseño.

## Principios de diseño

1. **Diseñar para la educación, no solo para la toxicidad.** Evalúe con [[discipline-specific-aied|instrumentos específicos de la materia]] y [[benchmark|puntos de referencia]] multiturno, y con auditorías de trato injusto, no con filtros de toxicidad de un solo turno.
2. **Preservar el trabajo de aprendizaje.** Las salvaguardas deberían mantener al estudiantado resolviendo, no solo mantenerlo a salvo: pista-no-respuesta, fricción correctiva y andamiaje que sostiene el esfuerzo [[cognitive-offloading|productivo]] en lugar de desactivarlo.
3. **Anclar en contenido verificado** con RAG y conocimiento del problema redactado por el profesorado.
4. **Preferir la alineación al rechazo.** Recompense la guía y el andamiaje en el entrenamiento en lugar de depender de reglas de rechazo frágiles.
5. **Exigir supervisión humana.** Control de calidad del profesorado en el bucle antes del despliegue y auditoría continua del trato diferencial.

- **Salvaguardar la tutoría procedimental con reglas integradas.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu y Sun (2026)]] concretan estos principios en un conjunto de salvaguardas auditable para un tutor de matemáticas basado en [[llm|grandes modelos de lenguaje]]: una **puerta de corrección numérica** con una salvaguarda de incertidumbre para que el tutor nunca asuma un compromiso epistémico injustificado, **restricciones de salida** que imponen brevedad y progresión en micropasos para gestionar la carga cognitiva, un **límite antipistas** que institucionaliza el principio de la lógica primero devolviendo al estudiante la agencia computacional, y una **puerta de despedida** que codifica la distinción entre finalización auténtica y terminación prematura. Estas reglas se consolidaron como reglas de arquitectura de prompts reproducibles y validadas en un piloto de aula con 40 estudiantes, un modelo de cómo traducir principios de [[pedagogical-safety|seguridad]] en salvaguardas auditables y replicables.

## Implicaciones para la práctica

**Para el profesorado**

- Juzgue un tutor por lo que el estudiantado puede hacer sin apoyo y no por su rendimiento en la sesión. En el [[rct|ensayo de campo aleatorizado]], un tutor GPT-4 dejó la exactitud de la práctica **+48%** más alta pero costó al estudiantado **17%** en el examen posterior sin supervisión, y la versión de «pista, no respuesta» eliminó esa pérdida. Toda señal de aula generada con la herramienta presente es la inflada.
- Cuando no pueda cambiar la herramienta, cambie lo que se califica sin ella. La medida sin ayuda es lo que hace visible la cuestión de las salvaguardas.
- Trate la «amabilidad» como un parámetro de diseño con un modo de fallo: un tutor que nunca replica ni corrige puede satisfacer al estudiantado mientras elimina la [[feedback|retroalimentación]] correctiva que el aprendizaje necesita.

**Para quienes desarrollan**

- Incorpore la salvaguarda en la ruta de interacción, no en una instrucción de prompt que un estudiante decidido pueda esquivar. El patrón «pista, no respuesta» es el valor predeterminado respaldado empíricamente.
- Reconozca que los umbrales son decisiones de política y no optimizaciones. Mover un corte de toxicidad de 0,3 a 0,7 redujo los prompts etiquetados del 35,62% al 12,4%; en un detector de estafas cambió 15 falsas alarmas y 18 estafas no detectadas por 2 y 36. Ningún corte elimina la disyuntiva, así que exponga la elección a la institución en lugar de enterrarla en una constante.
- Diseñe para el fallo silencioso. Los fallos dañinos aquí no son salidas tóxicas sino tutores que responden correctamente y erosionan el aprendizaje, o que rechazan de forma uniforme y consolidan la desigualdad.

**Para quienes investigan y auditan**

- Informe de las evaluaciones de salvaguardas frente a resultados sin ayuda; una salvaguarda que se sostiene en la sesión mientras deja el aprendizaje plano es un éxito parcial que las cifras de práctica malinterpretarán.
- Audite la justicia en los patrones de rechazo y de apoyo, ya que una salvaguarda aplicada de forma uniforme puede aún distribuir el beneficio de forma desigual.
- Informe del umbral del clasificador utilizado junto con cualquier afirmación de seguridad, porque la tasa de daño reportada no es comparable entre umbrales.

## Concepciones erróneas

**«Una salvaguarda es un filtro que se acopla a un modelo.»** Las salvaguardas son un conjunto por capas de controles que abarcan el diseño de prompts, el anclaje en conocimiento, la modelización de recompensas, el control de calidad del despliegue y la auditoría continua, y las capas no son intercambiables. Un filtro de contenido se sitúa en la salida; el patrón «pista, no respuesta» se sitúa en el prompt y determina lo que el sistema está dispuesto a hacer en absoluto. En el ensayo de campo aleatorizado, la versión con salvaguardas eliminó el [[ai-misuse-learning-harm|daño al aprendizaje]] que la versión sin ellas creaba, lo que es una propiedad del diseño de la interacción y no del filtro.

**«Si el modelo no produce contenido dañino, el sistema es seguro para quien aprende.»** El daño suele ser silencioso. Los fallos de tutoría más dañinos no son salidas tóxicas sino tutores que responden correctamente y erosionan el aprendizaje, o que rechazan de forma uniforme y consolidan la desigualdad: fallos ante los que un cribado de toxicidad es estructuralmente ciego, porque nada en ellos es ofensivo. Superar una auditoría de contenido es una condición necesaria que se informa como si fuera suficiente.

**«Los umbrales de las salvaguardas son decisiones de ingeniería que hay que ajustar.»** Un umbral es una decisión de política con un coste distributivo. Mover un corte de toxicidad de 0,3 a 0,7 redujo los prompts etiquetados del **35,62% al 12,4%**; en un detector de estafas cambió **15 falsas alarmas y 18 estafas no detectadas por 2 y 36**. Ningún corte elimina la disyuntiva: solo decide qué error prefiere la institución, y esa decisión pertenece a la institución y no a una constante predeterminada.

**«La auditoría de justicia es una preocupación separada de la adecuación de las salvaguardas.»** Los patrones de rechazo y de apoyo distribuyen el beneficio de forma desigual incluso cuando se aplican por igual, y una tasa media de daño oculta qué estudiantes lo absorben. La auditoría tiene que formar parte de la especificación de la salvaguarda, no ser un estudio encargado después.
