---
title: Aprendizaje basado en juegos
created: "2026-09-28T18:19:10-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
pedagogy: [active-learning, game-based-learning, motivation, student-engagement]
technology: [educational-robotics]
confidence: high
translation_of: concepts/game-based-learning
source_updated: "2026-12-21T23:03:07-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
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
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [educational-robotics, student-engagement, motivation, self-determination-theory, active-learning, simulation, project-based-learning, computational-thinking, cs-education, pedagogy, virtual-and-augmented-reality]
connected_articles: [karampa-students-game-designers-ai-literacy-2026, ai-game-based-learning-systematic-review-2026, game-based-gamified-robotics-education-review-2026, remind-robot-mediated-roleplay-antibullying-2026, motibo-digital-storytelling-robots-motivation-2026, bots-blocks-project-based-robotics-education-2026, white-wu-robotics-ai-education-2026, genai-motivation-engagement-2026, nasa-tlx-workload-gamified-ai-2026, arcs-motivational-ergonomics-gamified-ai-2026, xie-genai-mystery-game-legal-education-2026, hengsawat-ai-game-based-learning-computational-thinking-2026, kumar-picprompt-game-prompt-engineering-k12-2026, flor-unda-machine-learning-serious-games-review-2026, ashley-standards-to-simulation-genai-game-design-2026, du-conversational-ai-spoken-english-2026, yan-design-application-enhanced-serious-game-2026, huang-gamified-movement-assessment-feedback-university-2026, mcgiff-udgames-verifying-grammar-user-llm-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **El aprendizaje basado en juegos (GBL)** — el uso de los juegos mismos (digitales o físicos) como medio y contexto para el aprendizaje, donde la mecánica, los desafíos y la progresión del juego vehiculan el contenido educativo. [[learners|Quien aprende]] aprende *jugando*. De forma relacionada, la **gamificación** aplica elementos de diseño de juegos (puntos, insignias, niveles, tablas de clasificación) a actividades de aprendizaje que no son juegos, sin convertirlas en juegos completos. En la educación en IA y [[educational-robotics|robótica]], ambos enfoques se usan para hacer que el contenido técnico resulte atractivo y motivador.

## Preguntas para reflexionar

- El aprendizaje basado en juegos usa el juego mismo como medio para aprender: se aprende *jugando*. La gamificación solo superpone puntos, insignias y niveles a una actividad que no es un juego. ¿Qué tan distintos cree que son esos dos enfoques en su efecto sobre el aprendizaje real, frente a su efecto sobre la implicación a corto plazo?
- Una revisión comparativa encontró que el aprendizaje basado en juegos era más frecuente en entornos informales, mientras que la gamificación dominaba las aulas formales y favorecía el aprendizaje basado en proyectos. ¿Por qué cree que cada enfoque encontró un hogar distinto, y qué nos dice eso sobre dónde funciona mejor cada uno?
- La gamificación se fundamenta en la teoría de la autodeterminación: [[agency|autonomía]], competencia y relación. Si la motivación consiste en satisfacer esas necesidades, ¿por qué un sistema de puntos e insignias podría tener éxito o fracasar según cómo dé forma al esfuerzo y a la atención percibidos?
- La gamificación se suele suponer capaz de elevar la motivación por sí sola. ¿Qué tendría que mostrar la [[research-methods-aied|investigación]] sobre el esfuerzo y la atención percibidos antes de que usted atribuyera a un juego la mejora del aprendizaje? ¿Cuándo ha visto que un juego o unas insignias aumentaran la implicación sin mejorar realmente el aprendizaje, o al revés?

## Introducción

El GBL se fundamenta en las teorías de la [[motivation|motivación]], la [[student-engagement|implicación del estudiantado]] y el [[active-learning|aprendizaje activo]]: los juegos proporcionan motivación intrínseca, [[feedback|retroalimentación]] inmediata y contextos de problemas auténticos. Se solapa en particular con la [[simulation|simulación]], el [[project-based-learning|aprendizaje basado en proyectos]] y la [[educational-robotics|robots en la educación]]. El GBL es especialmente relevante para la [[educational-robotics|robots en la educación]], el [[computational-thinking|pensamiento computacional]] y la [[cs-education|enseñanza de la informática]], donde los juegos pueden hacer concretos y divertidos conceptos técnicos abstractos.

## Cómo aparece el GBL en la investigación

Un juego puede verificar gramática y significado analizando la entrada del jugador con Universal Dependencies y aplicando un banco de reglas específico del idioma, manteniendo la evaluación determinista y separada de la generación. [[mcgiff-udgames-verifying-grammar-user-llm-2026|McGiff et al. (2026)]] presentan UDGames v1 y su juego UDTelephone, con paquetes de reglas para irlandés e inglés, un modelo juez para comprobaciones semánticas y una pequeña revisión de expertos. En pares mínimos irlandeses reservados, el banco de reglas alcanzó mayor precisión que Gramadóir y una línea base de Llama ejecutada localmente. Un docente jugó una hora tras la revisión; ningún estudiante jugó al juego.

- **Educación en robótica:** [[game-based-gamified-robotics-education-review-2026|una revisión sistemática comparativa]] del aprendizaje basado en juegos y la gamificación en la educación en robótica encontró que el GBL era más frecuente en entornos informales, mientras que la gamificación dominaba las aulas formales y favorecía el [[project-based-learning|aprendizaje basado en proyectos]].
- **Juegos mediados por robots:** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] es un juego de rol mediado por un robot para la intervención contra el acoso escolar, y [[motibo-digital-storytelling-robots-motivation-2026|MotiBo]] usa la [[storytelling-in-education|narrativa digital]] interactiva para impulsar la motivación.
- **[[conversational-ai|Agentes conversacionales]] de IA en juegos de simulación:** Wenzel, Geiger y Liening (2026) derivan el marco CAIS-GBL —cuatro principios de diseño y quince características de diseño para agentes conversacionales de IA en el aprendizaje digital basado en juegos— a partir de metarrequisitos guiados por la teoría que abarcan la implicación cognitiva, motivacional, [[affective-computing|afectiva]] y [[sociocultural-learning|sociocultural]], con una postura de [[equity-in-ai-education|equidad]] por diseño. Su agente instanciado (Lara) en un juego de simulación empresarial tuvo una acogida positiva por su apoyo cognitivo, su [[community-of-inquiry|presencia social]] y su apoyo al [[self-regulated-learning|aprendizaje autorregulado]], y aborda la brecha habitual de retroalimentación [[formative-assessment|formativa]] limitada y [[reflection|reflexión]] estructurada en los juegos de simulación.

- **Eficacia del AI-GBL:** un [[meta-analysis-systematic-review|metaanálisis]] que abarca 55 estudios sobre aprendizaje basado en juegos apoyado por IA informa de ganancias en conocimiento, motivación intrínseca e implicación afectiva, aunque solo 4 estudios (7%) superaron su listón de alta calidad y solo 4 (7%) eran [[rct|ECA]] ([[ai-game-based-learning-systematic-review-2026|Kaşarcı y Yurt, 2026]]). La eficacia dependía de alinear el mecanismo de IA con una [[learning-theories|teoría del aprendizaje]] declarada.

- **Los modelos aprendidos rara vez cierran el bucle, y el ensayo limpio fue nulo.** Una revisión PRISMA de 49 estudios sobre aprendizaje automático en juegos encontró que la mayoría de los modelos solo predicen el juego —cinco de 31 se validaron a nivel de quien aprende, dos usaron una política aprendida— y su ensayo aleatorizado más grande elevó el progreso en el juego (5,60 frente a 4,49 niveles) sin elevar las [[learning-gains|ganancias de aprendizaje]] (6,60 frente a 6,87 puntos, p = 0,67) ([[flor-unda-machine-learning-serious-games-review-2026|Flor-Unda et al., 2026]]).
- **Los juegos de museo pueden combinar realidad aumentada y un personaje de IA generativa.** [[yan-design-application-enhanced-serious-game-2026|Yan et al. (2026)]] evaluaron DyeVerse, un juego serio sobre el azulejo azul de Nantong, con 60 estudiantes de grado en el China Blue Calico Museum, comparando una versión completa con IA y RA frente a una básica. La versión completa emparejaba reconocimiento de patrones y navegación con RA con un personaje LLM que respondía preguntas de visitantes. Las ganancias de aprendizaje post-test fueron sustancialmente mayores, y los jugadores calificaron mejor la interactividad, la diversión y la usabilidad, mientras que la inmersión y la implicación emocional solo se movieron ligeramente. Un grupo de control con varianza cero y descripciones de condiciones inconsistentes debilitan la estimación del efecto.

- **[[generative-ai|La IA generativa]] como autora del juego y no como jugadora:** [[xie-genai-mystery-game-legal-education-2026|Xie et al. (2026)]] hicieron que un modelo redactara siete personajes y material narrativo para un juego de rol de misterio sin conexión, y el juego superó después a la clase del mismo [[teacher-role|docente]] en un ensayo aleatorizado de 42 por brazo (η² parcial = 0,566). El estudiantado nunca usó la IA, así que el efecto pertenece al formato.

- **El estudiantado como diseñador de juegos y no como jugador:** [[karampa-students-game-designers-ai-literacy-2026|Karampa et al. (2026)]] hicieron que 22 estudiantes de primaria de entre 8 y 12 años diseñaran un juego de mesa de escape aumentado sobre desinformación, combinando el [[project-based-learning|aprendizaje basado en proyectos]] con el [[design-thinking|pensamiento de diseño]] y el marco de escape Room2Educ8. La [[ai-literacy|alfabetización en IA]] compuesta en un cuestionario DigComp 3.0 de 20 ítems subió de 3,684 a 4,309 en una escala de 5 puntos, t(21) = −21,086, p < 0,001, con mejora en las cinco áreas de competencia. La clase generó 11 propuestas con instrucciones de IA y las fusionó en un único juego construible. Se trata de [[self-report-measures|autoinforme]], de una sola clase y sin grupo de control.

- **Separe la IA en un entrenador de diálogo y un motor de dificultad.** Un entorno Roblox mejorado con IA para el pensamiento computacional de [[secondary-education|secundaria superior]] emparejó un personaje no jugador basado en GPT-4, limitado a dos o tres frases y al que se impedía dar respuestas, con un motor basado en reglas que fijaba la dificultad a partir del tiempo hasta la solución y la tasa de error ([[hengsawat-ai-game-based-learning-computational-thinking-2026|Hengsawat, Junruang y Kanjug, 2026]]).

- **Salas de escape con un chatbot integrado en el juego.** Una construcción de dos meses produjo una sala de escape 3D en el navegador para ciberseguridad de [[k-12|K-12]], con un panel de GPT-4o integrado como un robot al que el estudiantado puede preguntar; el profesorado se sumó a la segunda iteración y cerró un atajo en la cadena de puzles ([[na-yang-escape-room-cybersecurity-2026|Na y Yang (2026)]]).

- **El estándar, y no el juego, puede ser la unidad generativa.** Ashley (2026) propone el marco De los Estándares a la Simulación: Perplexity AI ingiere un manual estatal de preparación para la certificación y emite ítems en borrador etiquetados por competencias y niveles de profundidad del conocimiento, Gemini Notebook reconstruye el conjunto validado como apuntes de estudio, pódcast a dos voces y guiones de vídeo, y los materiales se exportan a Kahoot, Genially o a un escenario de realidad mixta ([[ashley-standards-to-simulation-genai-game-design-2026|Ashley, 2026]]). La afirmación es sobre la producción y no sobre el juego: el tiempo del profesorado pasa de redactar ítems a validarlos, con cada ítem mantenido trazable a un plan de estudios para la licencia. Es un marco conceptual sin cohorte ni medida de resultados, así que no dice nada sobre si los juegos resultantes enseñan mejor que un manual de repaso estático.

Una ronda de adivinanzas puede enseñar lo que escribir un prompt por sí solo no enseña. [[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar, Lim, Sotelo y Driscoll (2026)]] crearon PicPrompt, en el que una persona escribe un prompt que un modelo de texto a imagen convierte en imagen y el resto de la mesa adivina el prompt original antes de votar por el intento más cercano, y lo aplicaron con 22 estudiantes de 2.º a 9.º grado en un espacio de aprendizaje informal. Escribir un prompt y ver la imagen enseña causa y efecto, pero adivinar el prompt de otra persona a partir de la imagen es donde la lectura de quien mira resulta no ser la intención de quien lo escribió, y eso es lo que hace que la elección de palabras y la especificidad importen. El conocimiento autoevaluado sobre escritura de prompts pasó de 2,23 a 2,73 en una escala de cuatro puntos (p = 0,118, d = 0,35), y la proporción de quienes nunca habían escrito un prompt cayó de 8 de 22 a 1.

- **La capa de juego rara vez está aislada.** Una revisión estructurada de la práctica oral gamificada y mediada por tecnología encontró que solo siete de 42 estudios primarios usaron elementos de juego explícitos o juegos completos, y 32 probaron herramientas de IA, RV o reconocimiento de voz sin elementos de juego. Ninguno de los estudios de IA o RV separó la mecánica de juego del resto del tratamiento ([[du-conversational-ai-spoken-english-2026|Du et al. (2026)]]).

## Gamificación

Añadir elementos de juego a la evaluación de movimiento con IA puede mejorar tanto las habilidades como la implicación en educación física. [[huang-gamified-movement-assessment-feedback-university-2026|Huang et al. (2026)]] compararon 80 estudiantes de dos clases intactas de yoga en una universidad taiwanesa; una clase usó un sistema gamificado de estimación de posturas con niveles, puntos, tablas de clasificación e insignias, la otra la misma evaluación sin juegos. La clase gamificada obtuvo puntuaciones más altas en un post-test de habilidades de movimiento evaluado por jueces, mostró mayor implicación medida y tomó pruebas y revisó resultados con más frecuencia. La muestra es pequeña y asignada por clase, y ninguna medida de motivación probó el mecanismo ARCS.

**La gamificación** es la aplicación de elementos de diseño de juegos (puntos, insignias, niveles, tablas de clasificación, desafíos, barras de progreso) a contextos que no son juegos para motivar e implicar a las personas usuarias. A diferencia del aprendizaje basado en juegos —donde el aprendizaje ocurre *a través de* un juego—, la gamificación superpone mecánicas de juego a una actividad de aprendizaje existente sin convertirla en un juego completo. Se usa en educación para impulsar la motivación, la [[student-engagement|implicación del estudiantado]] y la persistencia, y se aplica ampliamente en entornos de aula formales.

La gamificación se fundamenta en la teoría motivacional, en particular en la [[self-determination-theory|teoría de la autodeterminación]] (que apoya la autonomía, la competencia y la relación) y en los marcos de cambio de comportamiento. Ha mostrado una sinergia particular con el [[project-based-learning|aprendizaje basado en proyectos]] en dominios aplicados como la robótica. La investigación muestra:

- **Educación en robótica:** la revisión comparativa encontró que la gamificación dominaba las aulas formales en la educación en robótica (p < 0,001) y favorecía con claridad el [[project-based-learning|aprendizaje basado en proyectos]] (p = 0,009), mientras que el aprendizaje basado en juegos era más común en entornos informales.
- **Implicación y motivación:** la gamificación se usa ampliamente para aumentar la implicación y la motivación del estudiantado en contextos de aprendizaje de IA, [[cs-education|programación]] y [[stem-education|STEM]]. La investigación sobre [[genai-motivation-engagement-2026|IA generativa, motivación e implicación]] examina cómo los elementos lúdicos se combinan con la IA para sostener el interés de quien aprende. Dos estudios de 2026 amplían esto comparando condiciones gamificadas y apoyadas por IA frente a la instrucción tradicional: [[nasa-tlx-workload-gamified-ai-2026|un estudio con NASA-TLX]] midió la carga de trabajo percibida en condiciones de aprendizaje tradicionales, gamificadas y apoyadas por IA, y [[arcs-motivational-ergonomics-gamified-ai-2026|un estudio ARCS]] examinó la «ergonomía» motivacional en el aprendizaje gamificado y apoyado por IA, con implicaciones para la [[professional-training|formación en el puesto de trabajo]]. En conjunto, aclaran que el beneficio motivacional de los diseños lúdicos y apoyados por IA depende de cómo dan forma al [[motivation|esfuerzo percibido]], a la carga de trabajo y a la atención (por ejemplo, las dimensiones de atención y relevancia del modelo ARCS), y no de la gamificación por sí sola.

El GBL y la gamificación se conectan en conjunto con la [[educational-robotics|robots en la educación]], la [[student-engagement|implicación del estudiantado]], la [[motivation|motivación]], la [[self-determination-theory|teoría de la autodeterminación]], el [[active-learning|aprendizaje activo]], la [[simulation|simulación]], el [[project-based-learning|aprendizaje basado en proyectos]] y el [[computational-thinking|pensamiento computacional]].

## Implicaciones para la práctica

**Para el profesorado**

- Pregunte qué hace repetir el juego al estudiantado, no si se divierte. La repetición de la operación correcta es el mecanismo; el disfrute es lo que hace tolerable la repetición.
- Trate los resultados motivacionales y de conocimiento como afirmaciones separadas, y no permita que un aumento de la motivación intrínseca se presente como evidencia de aprendizaje.
- Compruebe la calidad con el propio listón de la revisión antes de adoptar un título por la fuerza de una síntesis positiva: solo el 7% de los estudios lo cumplía.

**Para quienes desarrollan**

- Instrumente los resultados de aprendizaje por separado de la implicación y el afecto, y publique ambos.
- Construya primero la práctica productiva y después la capa de juego; una capa de juego sobre una práctica débil ha automatizado la parte que nunca escaseaba.

**Para quienes investigan**

- Eleve la calidad de diseño del campo y no su volumen; una tasa de alta calidad del 7% es la restricción vinculante de lo que se puede concluir.

- **La retroalimentación conversacional en una simulación eleva la carga cognitiva pertinente sin reducir la carga extrínseca.** En un juego de simulación empresarial de cinco semanas con **234 estudiantes**, quienes usaban con regularidad un chatbot de retroalimentación basado en GPT-4o informaron de una **carga [[cognitive-load-theory|cognitiva pertinente]] significativamente mayor** que quienes tenían acceso pero no lo usaban (β = −,468, p < ,001) y que el grupo de control con retroalimentación estática (β = −,253, p < ,028), mientras que la **carga extrínseca no mostró efecto** en ninguna de las dos especificaciones (F(1, 219) = 0,499, p = ,481). Ambas cargas **disminuyeron a lo largo de las cinco semanas** (extrínseca β = −,388, p < ,001), un efecto de novedad medido sobre la carga cognitiva y no sobre la implicación ([[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger y Liening, 2026]]). El punto de diseño es que la retroalimentación aportaba [[personalized-learning|personalización]], señalización, segmentación y estructura de avance a lo largo de 19 indicadores concretos; la superficie del chatbot por sí sola no es el tratamiento.

## Concepciones erróneas

**«El aprendizaje basado en juegos apoyado por IA tiene una base de evidencia sólida.»** La síntesis que respalda la afirmación es grande y delgada a la vez. Una **revisión sistemática de 55 estudios** encuentra efectos positivos sobre el conocimiento, la motivación intrínseca y la implicación afectiva, pero solo **4 estudios (7%) alcanzaron su umbral de alta calidad**. Un efecto positivo agrupado extraído de una literatura en la que el 93% de los estudios queda por debajo del propio listón de calidad de la revisión es una hipótesis con literatura adjunta, no un hallazgo sobre el que diseñar.

**«Los efectos positivos sobre la motivación y el conocimiento se refuerzan mutuamente.»** Se miden por separado y, en la literatura más amplia, se programan por separado: la [[student-engagement|implicación y el logro]] avanzan en calendarios distintos, así que un juego que eleva la motivación intrínseca ha demostrado un resultado. Tratar el resultado motivacional como corroboración del resultado de conocimiento infla un hallazgo de dos partes en uno más fuerte de lo que el diseño respalda.

**«Si un juego implica al estudiantado, el aprendizaje se sigue de la diversión.»** La diversión es el mecanismo de entrega de la repetición que el juego hace tolerable, no el mecanismo de aprendizaje. Un juego que añade implicación sin añadir práctica productiva ha añadido la parte que nunca escaseaba.
