---
title: "Ejemplos resueltos"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning, cognitive-apprenticeship, dialogic-feedback]
connected_faqs: [when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
created: "2026-11-28T18:40:00-05:00"
updated: "2026-12-25T18:20:39-05:00"
assessment: [dialogic-feedback]
translation_of: concepts/worked-examples
source_updated: "2026-12-22T07:40:10-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Ejemplos resueltos** — problemas resueltos total o parcialmente que un [[learners|estudiante]] estudia antes de intentar otros similares sin ayuda. La afirmación instruccional es que los novatos gastan memoria de trabajo traduciendo un enunciado en una ruta de solución, y un ejemplo muestra esa ruta para que el esfuerzo se dedique a entenderla y no a buscarla. La afirmación se sostiene sobre todo en quienes aprenden sin el [[prior-knowledge|conocimiento previo]] pertinente y sobre todo en habilidades y no en hechos, y por eso los ejemplos resueltos funcionan mejor como andamiaje programado que como mobiliario por defecto de la enseñanza.

## Preguntas para reflexionar

- Cuando muestra una solución en la pizarra, ¿qué se supone que debe estar haciendo el estudiantado mientras usted la muestra? Si no puede nombrar la actividad, ¿qué están aprendiendo?
- Los ejemplos resueltos ayudan a los novatos y pueden perjudicar a quien ya tiene el conocimiento previo. ¿Cómo sabría a qué grupo pertenece un estudiante dado antes de elegir?
- Un ejemplo resuelto elimina la búsqueda que hace esforzada la [[problem-solving|resolución de problemas]]. ¿Cuándo ayuda esa eliminación y cuándo se lleva el aprendizaje?
- El estudiantado suele preferir el ejemplo estático a una versión interactiva. ¿Qué le dice esa preferencia sobre para qué lo está usando?
- Si un [[intelligent-tutoring|tutor de IA]] puede generar un ejemplo a demanda, ¿qué impide que se convierta en la respuesta por defecto a cualquier dificultad?

## Introducción

Los ejemplos resueltos se sitúan en la frontera entre la ayuda y la enseñanza. En el relato clásico, una solución se descompone en pasos y el estudiante estudia los pasos con el objetivo de inducir la regla que los une. La alternativa es la práctica no guiada, en la que quien aprende busca el método: productiva para algunas tareas y frustrante para otras.

La distinción importa más en la enseñanza apoyada por IA de lo que importaba en los libros de texto, porque un tutor puede producir un ejemplo para cualquier problema en cualquier momento. Esa disponibilidad convierte un andamiaje diseñado en uno ambiental, y en la diferencia entre ambos se deciden los resultados de aprendizaje.


En el [[cognitive-apprenticeship|aprendizaje cognitivo]], un ejemplo resuelto puede ser el comienzo de una conversación. Deténgase antes de que el experto elija un método. ¿Qué indicio debería influir en la elección? Pida al estudiantado que compare su explicación con la del experto y pruebe la decisión en un problema nuevo.
## Por qué funcionan y para quién

El mecanismo tiene que ver con la [[cognitive-psychology|atención]]. Cuando alguien aprende sin conocimiento previo pertinente, un enunciado más una página en blanco consumen atención en seleccionar el procedimiento, y queda poco para entender la estructura. Un ejemplo aporta la estructura, de modo que la misma atención puede dedicarse a por qué se sigue cada paso.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Los experimentos de Yusuf con apoyo de IA generativa]] muestran el límite con claridad. El apoyo redujo la carga extrínseca y elevó el rendimiento sin apoyo sobre todo en quienes tenían menos experiencia, y una guía detallada les ayudó. En quienes tenían más experiencia, esa misma guía elevada aumentó la carga extrínseca y bajó las puntuaciones, porque la guía se había convertido en material que procesar y no en estructura que tomar prestada. Es el efecto de inversión por experiencia, y es la advertencia más importante para quien se sienta tentado de estandarizar los ejemplos en una cohorte.

[[naim-bypass-offload-scaffold-llm-learning-2026|Un estudio de las vías de rodeo, descarga y andamiaje con LLM]] sitúa la misma moderación en el conocimiento previo: el mismo apoyo que [[scaffolding|andamia]] a un estudiante rodea a otro. [[llm-adaptive-programming-error-explanations-2026|El trabajo sobre explicaciones adaptativas de errores en programación]] hace explícita la consecuencia de diseño al tratar la inversión por experiencia como una razón para adaptar la cantidad de guía en lugar de elegir un nivel de antemano.

## Las advertencias que deciden si un ejemplo ayuda

**Qué es el conocimiento decide la proporción.** [[rachatasumrit-example-problem-ratio-2026|Un experimento que manipuló la mezcla de ejemplos y problemas]] encontró que el óptimo depende del contenido: estudiar ejemplos sostenía el aprendizaje de habilidades generalizables, mientras que la práctica de prueba sostenía el aprendizaje literal de hechos, sin una única proporción de ejemplos y problemas que sirviera para ambos. Un curso que se fija en un solo calendario optimiza para un tipo de conocimiento y descuida el otro.

**El formato de entrega compra [[usability-research|usabilidad]], no aprendizaje.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Una comparación entre un ejemplo resuelto estático, un ejemplo resuelto guionizado por IA y un ejemplo inteligente conversacional]] encontró que todas las condiciones mejoraban, sin diferencias fiables entre ellas en el aprendizaje. En un seguimiento a cuatro semanas, la condición estática rindió mejor que la de guion, y el estudiantado que pudo elegir libremente usó de forma abrumadora el material estático. La versión conversacional puntuó más alto en usabilidad. Un envoltorio de IA tiene, por tanto, que justificarse por la implicación o la disponibilidad, y no por el aprendizaje.

**Los ejemplos pueden desplazar el esfuerzo que produce comprensión.** Los ejemplos resueltos pertenecen a la misma familia que las [[desirable-difficulties|dificultades deseables]], pero apuntan en la dirección contraria: eliminan una dificultad deliberadamente. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|El trabajo sobre andamiaje perceptivo en matemáticas]] muestra la tensión en la práctica, donde un apoyo que hace legible un problema también puede hacerlo demasiado fácil para pensar con él. La cuestión no es si andamiar, sino qué procesamiento deja el andamiaje al estudiante.

**La programación adaptativa supera a una dieta fija.** [[adaptive-scaffolding-cognitive-engagement-its|Un estudio de tutoría inteligente que comparó políticas adaptativas]] encontró que ambas políticas adaptativas superaban a la instrucción no [[adaptive-learning|adaptativa]], y la política de [[reinforcement-learning|aprendizaje por refuerzo]] eligió ejemplos guiados para la mayoría de sus asignaciones y aun así superó a una secuencia fija. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] llega a la misma conclusión desde el lado de la [[help-seeking|búsqueda de ayuda]]: un momento adaptativo que se activa solo con preguntas vagas evita convertirse en el problema de la inversión por experiencia. OATutor muestra el mismo principio en un tutor de [[open-source|código abierto]], donde la práctica guiada por ejemplos se secuencia en lugar de ofrecerse en todas partes.

**Un ejemplo resuelto no sustituye a la retroalimentación sobre el intento propio.** La literatura sobre ejemplos trata de la adquisición inicial. Una vez que un estudiante está produciendo trabajo, la pregunta pasa a ser qué dice la [[feedback|retroalimentación]] sobre su intento, y un ejemplo de solución correcta responde a otra pregunta.

## Usar ejemplos con IA, sin exceso de andamiaje

El riesgo práctico en un curso apoyado por IA es que el ejemplo se convierta en la primera respuesta a cualquier dificultad. [[ai-particle-physics-education-redesign-2026|Un rediseño de un curso de física de partículas]] integró los ejemplos en una secuencia de preparación de prerrequisitos, ejemplos resueltos, retroalimentación y consolidación, que es el patrón que respalda la evidencia: ejemplos colocados antes de la práctica y retirados a medida que crece la competencia.

De los estudios anteriores se derivan dos reglas de diseño. Primera, ate el ejemplo al conocimiento que se está aprendiendo: ejemplos para las habilidades, práctica y recuperación para los hechos. Segunda, haga de la retirada una regla visible y no un juicio discrecional, para que un estudiante que ya no necesita el ejemplo no siga recibiéndolo.

La regla más difícil tiene que ver con el momento. Un estudiante que todavía no lo ha intentado no sabe qué buscar en un ejemplo, y uno que ha luchado de forma productiva está listo para ver la estructura. Colocar el ejemplo después de un intento —incluso de uno fallido— preserva el [[desirable-difficulties|esfuerzo productivo]] que el ejemplo está llamado a informar.

El acceso a un [[generative-ai|solucionador generativo]] es un problema de diseño distinto del de presentar un ejemplo estático. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González y Dans Álvarez de Sotomayor (2026)]] proponen la *latencia cognitiva productiva*: el intervalo regulado en el que una operación formativamente valiosa todavía debe realizarla quien aprende antes de que el sistema la resuelva. La paradoja que nombran es la misma asimetría que gobierna el uso de ejemplos: quien sabe más puede evaluar mejor la asistencia, de modo que un acceso sin regular amplía la brecha que pretende cerrar. Su regla es que el intervalo se diseña en lugar de dejarse a un retardo fijo.

## Cuando un estudiante se atasca durante la revisión

Un estudiante puede entender las palabras «explica tu razonamiento» y aun así no tener idea de cómo se ve una explicación. Durante [[dialogic-feedback|un intercambio de retroalimentación]], muestre dos líneas de una solución diferente. Piense en voz alta sobre por qué la segunda línea se sigue de la primera. Después pida al estudiantado que aporte la conexión que falta en su propio ejemplo.

## Implicaciones para la práctica

- **Coloque los ejemplos antes de la práctica, no en su lugar.** Estudie un caso resuelto, intente después uno similar sin ayuda y compare. En la comparación se consolida el aprendizaje.
- **Ajuste el ejemplo al conocimiento previo.** Quien tiene los antecedentes pertinentes gana menos y puede perder terreno; deje que lo intente primero y consulte el ejemplo como referencia.
- **Use ejemplos para los procedimientos y práctica para los hechos.** Una única proporción de ejemplos y problemas en todo un curso será errónea para la mitad de su contenido.
- **No espere que un ejemplo entregado por IA enseñe más.** Puede ser más usable y más disponible; la evidencia sobre aprendizaje no muestra que supere a un ejemplo estático bien hecho.
- **Mantenga el esfuerzo antes de la demostración.** Un ejemplo ofrecido antes de cualquier intento elimina la búsqueda que hace significativa la explicación que sigue.

## Concepciones erróneas

- **«Más ejemplos resueltos significa más apoyo.»** Más allá del punto en que alguien tiene la estructura, un ejemplo añade material que procesar en lugar de estructura que tomar prestada, y el estudiantado con más experiencia rinde peor con él.
- **«Un ejemplo conversacional debe enseñar más que uno impreso.»** En la comparación se movieron la usabilidad y la preferencia; el aprendizaje no, y el estudiantado eligió la versión estática cuando pudo elegir.
- **«Los ejemplos resueltos y el esfuerzo productivo son opuestos, así que hay que elegir uno.»** Están secuenciados: el esfuerzo hace legible el ejemplo, y el ejemplo hace productivo el siguiente esfuerzo.
- **«Los ejemplos son una opción segura porque no pueden perjudicar a nadie.»** Pueden perjudicar a quienes ya tienen el conocimiento, y pueden sustituir en silencio la [[retrieval-spacing-interleaving|práctica de recuperación]] que los hechos necesitan.
