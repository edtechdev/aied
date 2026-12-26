---
title: "Transferencia del aprendizaje"
created: "2026-09-28T20:20:21-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
assessment: [feedback-uptake]
connected_faqs: [introduce-and-fade-ai-assistance, check-learning-after-ai-feedback]
translation_of: concepts/transfer-of-learning
source_updated: "2026-12-24T09:19:38-05:00"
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
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **La transferencia del aprendizaje** — el grado en que los conocimientos o las habilidades adquiridos en un contexto (por ejemplo, la práctica con una herramienta de IA) persisten y se aplican en un contexto distinto (por ejemplo, el desempeño independiente sin la herramienta). En la [[ai-education|IA en la educación]], la transferencia es la gran pregunta abierta: si las ganancias de rendimiento que el estudiantado muestra *con* herramientas de IA se traducen en un aprendizaje duradero que pueda demostrar *sin* ellas.

## Preguntas para reflexionar

- Aquí hay un patrón llamativo: el estudiantado suele mostrar ganancias inmediatas en tareas asistidas por IA, pero esas ganancias pueden desvanecerse —o incluso invertirse— cuando se retira la IA. Antes de leer las explicaciones, ¿por qué cree que una herramienta que claramente ayuda en el momento podría acabar dejando al estudiantado peor sin ella?
- Recuerde algo que aprendió a hacer con un tutor, una calculadora o un asistente y que después tuvo que hacer solo. ¿Se transfirió la habilidad o se sintió dependiente de la ayuda? ¿Qué diferenciaba a las experiencias que se transfirieron bien de las que no?
- Una intuición común es que «practicar es practicar»: que hacer una tarea con ayuda construye la misma habilidad que hacerla solo. ¿Dónde puede engañar esa intuición, sobre todo cuando la ayuda es una IA que completa el razonamiento por usted en lugar de guiarlo?
- La distinción es entre los «efectos con» una tecnología y los «efectos de» ella: rendir mejor mientras se usa la herramienta frente a volverse más capaz sin ella. Si usted es docente, diseñador o estudiante, ¿cuál de los dos es su objetivo real y cómo sabría que lo ha alcanzado?
- La evidencia sugiere que importa cuánto trabajo cognitivo delega: delegar tareas superficiales como la gramática perjudica menos la transferencia que delegar el razonamiento profundo y la estructura. Piense en la última vez que usó IA en una tarea. ¿Qué «capa» delegó y qué predice esa elección sobre lo que retendría?
- Varias condiciones podrían favorecer la transferencia positiva: [[pedagogy|barreras pedagógicas]] de [[guardrails|seguridad]], retirada progresiva del apoyo, calibración a la preparación de quien aprende. Si usted diseñara (o fuera usuario de) una herramienta de aprendizaje con IA, ¿qué exigiría para que las ganancias mientras se usa se conviertan en capacidad duradera sin ella?

## Introducción

La transferencia del aprendizaje es una preocupación fundacional en la [[research-methods-aied|investigación]] educativa, y las herramientas de IA la han vuelto urgente. El patrón empírico definitorio documentado en los estudios sobre IA en la educación es una **paradoja de la transferencia**: el estudiantado que usa IA suele mostrar ganancias inmediatas y medibles en las tareas donde la IA está disponible, pero esas ganancias a menudo no persisten —o incluso se invierten— cuando se retira la IA y el estudiantado debe demostrar su comprensión de forma independiente. Este patrón implica a la [[cognitive-offloading|dependencia excesiva]], a la teoría de la carga cognitiva y a la [[metacognition|metacognición]] como mecanismos en juego, y conecta directamente con los debates sobre el diseño de la [[intelligent-tutoring|tutoría con IA]].

La preparación no es transferencia: la práctica oral asistida por IA se asoció con menor [[anxiety-and-stress|ansiedad]] al hablar y mayor disposición a comunicarse con personas, pero ninguno de los dos estudios observó el habla humana, lo que deja la ruta de la práctica con IA a la capacidad comunicativa humana como una propuesta pedagógica no puesta a prueba ([[ai-speaking-practice-communicative-readiness-2026|Wang y Li (2026)]]).

### La paradoja de la transferencia

El estudiantado que usa IA suele mostrar **ganancias inmediatas y medibles** en las tareas donde la IA está disponible. Sin embargo, cuando se retira la IA:

- Los efectos se vuelven **mixtos o negativos**
- Las ganancias a menudo **no se transfieren** a entornos no evaluados
- El estudiantado puede volverse **dependiente de la herramienta** a costa del razonamiento independiente

La base de evidencia, sintetizada en la revisión [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], es consistente en todos los dominios:

| Estudio | Contexto | Efecto inmediato | Efecto de transferencia | Mecanismo |
|---|---|---|---|---|
| Bastani et al. (2025) | Matemáticas de [[secondary-education|secundaria]] | Mejores calificaciones en la práctica | **~17% peor** en exámenes finales sin material | El chatbot de propósito general hizo el trabajo |
| Chen et al. (2025) | Deberes de [[cs-education|programación]] | Mejores notas en los deberes | **Ninguna mejora** en exámenes sin asistencia | El tutor con [[llm|LLM]] resolvía los problemas por el estudiantado |
| Lehmann et al. (2025) | Programación | Más temas cubiertos | **Perjudicó la comprensión**; amplió las brechas | IA de propósito general para estudiantes con pocos conocimientos previos |
| Stadler et al. (2024) | Investigación académica | Tareas completadas más rápido | **Razonamiento de menor calidad** frente a la búsqueda | Menor [[student-engagement|implicación]] cognitiva |
| Kosmyna et al. (2025) | Escritura de ensayos | Mayor calidad del ensayo | **El 83% no recordó** sus propias citas | Autoría externalizada |

Los cinco estudios muestran un patrón de **transferencia negativa o nula** cuando la intervención es IA de propósito general.

### Mecanismos que socavan la transferencia

**Desplazamiento metacognitivo.** Que la IA complete el razonamiento reduce las oportunidades del estudiantado para monitorizar su propia comprensión y seleccionar estrategias. El estudiantado que usó IA era menos capaz de explicar sus respuestas cuando se le preguntaba. Esto conecta con la investigación sobre [[metacognition|metacognición]] y la automonitorización, y con [[vibe-compiler-metacognition-genai-agency-2026|la evidencia de que los cursos estructurados aumentan la competencia metacognitiva mientras que los asistentes LLM sin más no lo hacen]].

**Supresión de la carga pertinente.** La IA de propósito general reduce no solo la carga cognitiva extrínseca (distractora), sino también la carga *pertinente*: el esfuerzo mental productivo que codifica conocimiento duradero. Una práctica más fácil se siente mejor, pero almacena huellas más débiles. Véase la [[cognitive-load-theory|teoría de la carga cognitiva]] y la distinción entre [[stanford-evidence-base-ai-k12-2026|IA específica para la tutoría e IA de propósito general]].

**Dependencia excesiva / inversión de la experticia.** Las personas noveles a las que se dan respuestas no construyen esquemas. La IA de propósito general ofrece respuestas; una tutoría eficaz ofrece guía estructurada. Cuando se dan atajos de nivel experto a personas noveles, el aprendizaje se interrumpe: el principio de las [[desirable-difficulties|dificultades deseables]] a la inversa.

**Desempeño dependiente de la herramienta.** El estudiantado puede optimizar para las posibilidades concretas de la herramienta de IA ([[prompt-engineering|ingeniería de prompts]], dependencia de la estructura del código generado) en lugar de construir generalización de dominio, una forma de [[cognitive-offloading-speedup-illusion|delegación cognitiva]] que se siente productiva pero desplaza el aprendizaje duradero.

**Desacoplamiento social.** Un socio LLM puede sostener un tema, hacer preguntas de seguimiento y simular un rol sin mantener objetivos, relaciones ni responsabilidad más allá del siguiente turno, así que [[chen-communicative-readiness-llm-language-teaching-2026|Chen y Faya-Ornia (2026)]] califican la conversación con IA de semiauténtica y tratan el contexto social como una dimensión de la transferencia separada de la modalidad, el entorno y el tiempo. Una tarea emparejada por contenido sigue siendo, por tanto, una larga distancia de transferencia hasta una persona.

Un aula protegida también puede enseñar el hábito equivocado: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai y Zhang (2026)]] advierten de que las [[simulation|simulaciones]] con reglas fijadas de antemano filtran la incertidumbre y refuerzan el seguimiento de reglas, de modo que los hábitos de decisión formados dentro de ellas pueden convertirse en una carga cognitiva una vez que el estudiantado se enfrenta a intereses contrapuestos y a información incompleta en entornos reales.
**Delegación sensible a la capa y transferencia.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] pone a prueba directamente la distinción de Salomon, Perkins y Globerson entre «efectos con» y «efectos de» la tecnología en la escritura asistida por [[generative-ai|IA generativa]]: un cuasiexperimento de ocho semanas encontró que la colaboración abierta con IA maximizaba el desempeño en la escritura con apoyo, pero produjo los resultados *más bajos* de transferencia cercana en condiciones independientes sin IA, mientras que un apoyo acotado con reflexión preservaba la competencia independiente. Las capas de delegación más profundas (razonamiento, estructura) predijeron peor transferencia que las capas superficiales (gramática). Es evidencia directa de aula de que las ganancias de rendimiento *con* apoyo no se transfieren al desempeño independiente *sin* apoyo, y de que la profundidad de la delegación, y no solo si se usa IA, da forma a la transferencia.

**Un segundo cuasiexperimento replica el patrón en la escritura en segunda lengua.** [[huang-structured-genai-l2-writing-transfer-2026|Huang (2026)]] encontró que 373 estudiantes universitarios que siguieron un paquete de escritura con IA de cuatro etapas superaron a quienes usaron IA sin estructura en un ensayo argumentativo diferido y sin IA, mientras que el acceso no estructurado no produjo ninguna ventaja diferida.

Un caso complementario, aunque confundido, procede de la [[physics-education|física]]: el rediseño del curso introductorio de física nuclear y de partículas de la Universidad del Ruhr en Bochum ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) hizo que el estudiantado completara con éxito problemas de investigación colaborativos y ricos en recursos con asistencia de IA, pero ese mismo estudiantado promedió 20,6/80 en un examen escrito convencional sin ayuda, y varios intentos serios no lograron completar cálculos estándar. Los autores lo leen como evidencia de que el desempeño asistido no se transfiere automáticamente al desempeño sin indicaciones, y su remedio es un diseño deliberado: hacer del examen escrito el único factor determinante de la nota, publicar los problemas de clase con antelación para que el tiempo de clase se convierta en discusión preparada, y añadir preparación de prerrequisitos, [[worked-examples|ejemplos resueltos]] y consolidación en torno al trabajo exploratorio en el que se permite la IA.

Su imagen especular es la [[deskilling|pérdida de habilidades]], en la que una capacidad nunca llega a formarse o se desvanece por falta de uso.

## Condiciones que favorecen la transferencia positiva

La evidencia limitada sugiere que la transferencia es posible cuando:

- **Hay barreras pedagógicas de seguridad** — pistas paso a paso, focalización en las [[misconceptions|ideas erróneas]], [[socratic-method|preguntas socráticas]] (la variante de tutoría de Bastani et al., 2025)
- **Se preservan las estrategias tradicionales** — tomar notas junto con el uso de IA mejoró la retención (Kreijkes et al., 2026)
- **La IA se usa para la práctica [[formative-assessment|formativa]] y no [[summative-assessment|sumativa]]** — andamiaje durante el aprendizaje y no durante la evaluación
- **El formato de práctica se ajusta al conocimiento que se va a transferir.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger y Carvalho (2025)]] encuentran que las ganancias de la práctica de recuperación a menudo no se transfieren a problemas desconocidos —refuerzan la memoria de un procedimiento sin habilitar su uso en contextos nuevos— y que una generalización duradera a aplicaciones novedosas exige emparejar la práctica con ejemplos resueltos que apoyen la inducción de la habilidad; la proporción óptima entre ejemplos y problemas depende, por tanto, de si el contenido es un dato literal o una habilidad generalizable.
- **La experticia de quien aprende está calibrada** — la herramienta adapta el apoyo a la preparación en lugar de recurrir por defecto a la asistencia completa

- **La transferencia como criterio que separa el aprendizaje de la asistencia.** [[yan-agentivism-learning-theory-ai-2026|Yan y Gašević (2026)]] construyen su teoría del aprendizaje humano-IA en torno a la transferencia con apoyo reducido: el desempeño asistido cuenta como aprendizaje solo si la capacidad persiste una vez retirado el apoyo, lo que convierte la transferencia en la prueba y no en uno más entre varios resultados. Su propuesta es direccional: exigir la comprobación de fuentes o la justificación durante el trabajo apoyado por IA debería mejorar el desempeño diferido, mientras que la delegación repetida y sin fricción, sin reconstrucción, debería debilitar la calibración que las personas que aprenden tienen de su propia competencia.

- **La guía está ubicada junto al trabajo.** Frente al patrón de transferencia negativa de la tabla anterior, una comparación con 36 participantes encontró que [[learners|quienes aprendían]] con ayuda de un [[educational-robotics|robot de escritorio]] mantuvieron su puntuación en 7,0/10 una vez retirada la ayuda, mientras que quienes recibieron ayuda de ChatGPT cayeron a 4,4/10, una puntuación de transferencia a corto plazo un 60% mayor ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). El resultado es transferencia a corto plazo medida unos 35 minutos después de la tarea, sin prueba de retención diferida, en 36 participantes de un solo campus.

Esto se alinea con la investigación sobre [[intelligent-tutoring|tutoría con IA]] que muestra que las herramientas específicas para la tutoría con barreras pedagógicas de seguridad superan a los [[conversational-ai|chatbots]] de propósito general, y con los principios del [[scaffolding|andamiaje]] sobre la retirada progresiva del apoyo a medida que crece la competencia.

### Preguntas sin respuesta

1. **Escala temporal:** ¿mejora la transferencia a lo largo de semanas o meses de uso, o se profundiza la dependencia?
2. **Diferencias de dominio:** ¿es mejor la transferencia en dominios bien estructurados (matemáticas) que en dominios poco estructurados (escritura)?
3. **Diferencias individuales:** ¿sufre menos pérdida de transferencia el estudiantado con [[prior-knowledge|conocimientos previos]] elevados que las personas noveles?
4. **Remediación de habilidades:** ¿pueden las sesiones explícitas de práctica «sin IA» revertir la dependencia de la herramienta?

La cuestión de la escala temporal tiene ahora una formalización. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] denomina «desvanecimiento cognitivo» al intervalo posterior a la retirada y le atribuye cuatro resultados candidatos: rebote elástico, meseta parcial, andamiaje latente y recuperación excesiva. La reversibilidad, sostiene el artículo, es lo que determina la gravedad, y propone un protocolo preregistrable de tres brazos y veintidós semanas para medirla. Los estudios anteriores probaron la transferencia horas después de que terminara la asistencia, así que las semanas posteriores son la parte de la primera pregunta abierta que sigue genuinamente sin medir.

La brecha tampoco se limita a los estudios anteriores. Una revisión de 41 estudios ESL/EFL sobre [[writing-education|escritura académica]] asistida por IA generativa encontró uno, Tekir, que usó pruebas posteriores diferidas para comprobar si las ganancias reflexivas persistían, y ninguno que demuestre ganancias que sobrevivan a la retirada de la herramienta. Ningún otro de los estudios incluidos vuelve a los mismos escritores una vez que el modelo desaparece, así que en este dominio el intervalo posterior a la retirada no está medido de forma escasa, sino sin medir ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo y Ithindi, 2026]]).

Un cuasiexperimento de escritura en L2 con 60 estudiantes sí vuelve sobre los mismos escritores después de la retirada: una clase que recibió dos semanas de preparación afectiva antes del acceso a ChatGPT y Grammarly conservó cerca del 94 % de su puntuación de escritura en el postest cuatro semanas después de retirar las herramientas ([[sheeba-sisly-affective-preparation-l2-writing-2026|Sheeba Sisly et al., 2026]]). El diseño agrupó la preparación afectiva con el acceso a las herramientas y asignó clases intactas, así que el nivel retenido describe un paquete y no la contribución de la IA por sí sola.

**Retirar la herramienta cambia las condiciones y no la tarea, así que una nueva prueba de la misma tarea mide independencia y no transferencia.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] propone puntuar el aprendizaje mediado por IA mediante la competencia residual: el desempeño independiente una vez retirada la IA, referido a una línea base y reportado en uno de cuatro niveles. Solo los dos extremos, la transferencia cercana y la lejana, son transferencia en sentido estricto, mientras que los dos primeros prueban la retirada y el retraso. Esa misma contabilidad convierte la dependencia en algo medible, ya que dos personas pueden mostrar la misma caída de asistido a independiente mientras una ganó mucho más en la medida sin ayuda. Es un artículo teórico sin datos, y su aportación es la contabilidad, no la evidencia de que algún programa produzca competencia residual.

La transferencia entre lenguas es la forma más débil del registro. En un estudio de [[english-education|EAP]] de quince semanas en Arabia Saudí, la afirmación de que las estrategias argumentativas pasaban al árabe se apoyaba en 18 segmentos [[self-report-measures|autodeclarados]] de 330 [[reflection|reflexiones]] codificadas, y no se ejecutó ninguna tarea de argumentación en la primera lengua para comprobarlo; los mismos registros que aportaron la evidencia también aportaron la instrucción de reflexionar. La transferencia autodeclarada es una afirmación sobre lo que quien aprende cree que hizo, y no puede separar la generalización de un estudiante que aprende qué debe contener una reflexión ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**La ayuda que eleva la puntuación puede no sobrevivir a su propia retirada.** [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] agruparon 23 ensayos aleatorizados de instrucción en radiología apoyada por IA y encontraron una ganancia grande en el desempeño en pruebas a corto plazo (g = 0,96, IC del 95% 0,75–1,16), pero solo cuatro ensayos con 252 estudiantes evaluaron la interpretación sin la herramienta, y eran demasiado heterogéneos para agruparlos (I² = 89,5%; intervalo de predicción −0,60 a 3,07). Los autores nombran la retención y la transferencia sin ayuda como el resultado que el campo no ha medido.

### Conexiones con conceptos relacionados

La transferencia del aprendizaje conecta con la [[metacognition|metacognición]] (automonitorización de la comprensión), la teoría de la carga cognitiva (carga pertinente frente a extrínseca), las [[desirable-difficulties|dificultades deseables]] (esfuerzo productivo), el [[scaffolding|andamiaje]] (retirada progresiva del apoyo), la [[cognitive-offloading|dependencia excesiva]] (dependencia de la herramienta) y el [[sociocultural-learning|aprendizaje sociocultural]] (la IA de propósito general opera fuera de la ZDP al completar el trabajo por el estudiantado). Es el puente entre el desempeño asistido y el aprendizaje genuino: la distinción que representa [[stanford-evidence-base-ai-k12-2026|Walker (2026)]] y la pregunta central para la eficacia de la [[intelligent-tutoring|tutoría con IA]].

**La segunda prueba sin IA procede de un estudio de aula, no de una revisión.** [[error-based-instruction-challenge-ai-stem-2026|Agastine y Badhri Narayanaa (2026)]] midieron la transferencia diferida con la IA retirada en 12 aulas de física preasignadas: 459 de 480 estudiantes completaron la prueba sin IA, y la condición de crítica de errores conservó una ventaja a nivel de aula que se mantenía al excluir cualquier aula individual. El diseño no es aleatorizado, así que la estimación se apoya en el ajuste por línea base y en el modelado a nivel de aula, pero es uno de los pocos intentos de comprobar si el trabajo de crítica de errores viaja más allá de la herramienta.

## Cambie el ejemplo y retire la pista por separado

Una buena revisión muestra [[feedback-uptake|cómo usó quien aprende el consejo]] en las condiciones originales. En un ensayo de economía, [[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu et al. (2026)]] encontraron una ventaja de los comentarios docentes asistidos por IA en las revisiones que no apareció en el postest.

Si un estudiante se atasca en un [[check-learning-after-ai-feedback|problema nuevo]], restablezca solo la pista. El éxito puede indicar dificultad para reconocer cuándo se aplica el principio. Si la pista sirve de poco, vuelva a un problema conocido sin ayuda. Un estudiante que también se atasca allí puede necesitar más práctica con el principio mismo.

## Implicaciones para la práctica

El profesorado puede convertir una tarea sin ayuda en un componente calificado del curso en lugar de un añadido. El curso de física que hizo del examen escrito el único factor determinante de la nota es el movimiento de diseño, porque el trabajo asistido no se había trasladado al cálculo sin indicaciones.

Quienes diseñan la evaluación pueden conservar una versión sin herramientas de cada tarea clave y puntuarla por separado, ya que una nueva prueba tras la retirada mide independencia y no transferencia. La transferencia cercana y lejana, el retraso y la simple retirada son afirmaciones distintas sobre lo que el estudiantado retuvo.

Quienes diseñan la instrucción pueden acotar lo que la herramienta puede hacer dentro de una secuencia de práctica. Deje que el estudiantado pida correcciones de gramática y pistas mientras la herramienta se mantiene fuera del razonamiento y de la estructura, ya que la profundidad de la delegación se asoció con peor independencia en el estudio de escritura.

Quienes forman al profesorado pueden hacer de la automonitorización del estudiantado un objeto explícito de instrucción, ya que la metacognición desplazada es un mecanismo nombrado detrás del desvanecimiento. Pedir al estudiantado que reconstruya una respuesta antes de consultar una herramienta ejercita la monitorización que el trabajo asistido elimina.

Quienes investigan pueden diseñar una prueba posterior diferida y un intervalo de retirada en lugar de detenerse en una puntuación tomada con la herramienta presente. En la revisión sobre escritura, ningún estudio incluido volvió a los mismos escritores una vez desaparecido el modelo.

## Concepciones erróneas

**«Las ganancias en tareas asistidas por IA demuestran un aprendizaje transferible.»** El patrón que encuentra la evidencia es el contrario: **los cinco estudios** de la síntesis reseñada aquí muestran **transferencia negativa o nula** cuando la intervención es IA de propósito general —estudiantado de [[math-education|matemáticas]] de secundaria con mejores calificaciones en la práctica que obtuvo **alrededor de un 17% peor** en exámenes finales sin material, y un estudio de escritura de ensayos en el que **el 83% no recordó** sus propias citas—. El desempeño asistido inmediato es la medida menos transferible de la que se dispone.

**«Si un estudiante puede hacerlo con la IA, puede hacerlo.»** Esa es la definición del fracaso y no su ausencia. La transferencia exige que la capacidad sobreviva a la retirada del apoyo, y los estudios que prueban esa retirada encuentran que la capacidad estaba en la herramienta. Quien puede producir un artefacto mientras el razonamiento se realiza en otro lugar ha sido entrenado en una habilidad distinta: operar la herramienta.

**«La transferencia proviene de modelos más capaces.»** La transferencia proviene de las condiciones que la producen: la generalidad de la práctica, la variabilidad de los contextos y la medida en que quien aprende generó el razonamiento por sí mismo. La capacidad del modelo eleva el techo del desempeño asistido y no hace nada en particular por lo que queda cuando el modelo ya no está.

**«La guía siempre favorece la transferencia, así que cuanta más guía, mejor.»** La guía que realiza el razonamiento sustituye al proceso del que depende la transferencia. La distinción está entre la ayuda que mantiene a quien aprende generando el paso siguiente y la ayuda que lo genera por esa persona, y solo la primera queda del lado de la transferencia en esa línea.
