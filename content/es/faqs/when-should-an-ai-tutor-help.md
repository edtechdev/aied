---
title: "¿Cuándo debe interrumpir un tutor de IA, ofrecer una pista o simplemente esperar?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-17T11:55:55-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Imagine que está ayudando a un estudiante con un problema de matemáticas. Usted hace una pregunta. El estudiante empieza a responder y usted hace otra pregunta. Empieza a escribir algo y usted señala un error. Lo borra y usted le dice qué escribir.

¿Cuánto cree que tardaría ese estudiante en soltar el lápiz y dejar que usted termine el problema?

Ahora mire una transcripción de un estudiante trabajando con su [[intelligent-tutoring|tutor de IA]]. ¿Quién tiene el lápiz?

## La versión breve

**Deje que los estudiantes terminen una idea. Haga que sea fácil obtener ayuda. Una vez que haya ayudado, déles algo que valga la pena hacer con esa ayuda.**

Si está desarrollando un tutor, una de las respuestas posibles a "¿Qué debería decir el tutor a continuación?" debería ser "Nada todavía".

Si está seleccionando un tutor, pruebe a decirle "Espera un momento. Creo que ya veo en qué me equivoqué". Fíjese si espera.

## ¿Qué tiene de malo ofrecer ayuda?

Nada, por lo general. Pero considere la diferencia entre tener un tutor disponible en el laboratorio de matemáticas y tener uno mirando por encima de su hombro, comentando todo lo que escribe.

Los investigadores se han referido al problema de decidir cuánta ayuda proporcionar y cuánta retener como el *dilema de la asistencia*. Puede hacer el problema actual considerablemente más fácil si hace la parte difícil por el estudiante. ¿Qué se suponía que el estudiante debía aprender a hacer?

Suponga que está enseñando a los estudiantes a decidir si dos variables están relacionadas. Bien podría dejar que el software haga toda la aritmética necesaria para calcular una correlación. Suponga en cambio que está enseñando a los estudiantes a calcular una correlación. El mismo software. Los mismos datos. Una decisión distinta sobre qué ayuda proporcionar.

Decida de antemano qué decisiones necesitan tomar los estudiantes por sí mismos. Otras dificultades, como encontrar el archivo de datos o conseguir que se muestre la gráfica, puede que quiera resolverlas de inmediato. Nadie tiene que batallar con una [[accessibility|gráfica inaccesible]] para aprender estadística.

## ¿Puede saber el tutor cuándo no intervenir?

En [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], los investigadores dieron a nueve [[llm|modelos de lenguaje]] una opción entre 11 acciones de entrenamiento, incluida la de mantenerse al margen. Incluso el mejor modelo seleccionó la acción designada solo alrededor del 43% de las veces. Los modelos tuvieron especial dificultad para dejar que los estudiantes avanzaran por su cuenta. Eran conversaciones de matemáticas generadas. Las puntuaciones nos dicen cuán de cerca coincidieron los modelos con las decisiones de entrenamiento previstas.

Los desarrolladores de [[pal-dice-intervention-necessity-tutoring-2026|DICE]] separaron la decisión de *si* intervenir de la decisión sobre *qué decir*. Intentaron estimar qué pasaría si se dejara continuar al estudiante. En sus sesiones simuladas de tutoría de matemáticas, una versión redujo las intervenciones innecesarias de alrededor del 42% con un tutor de comparación a alrededor del 3%. Yo tomaría prestada la idea de incluir una opción de "esperar". No usaría esos porcentajes para fijar una cuota de con qué frecuencia interrumpir a estudiantes reales.

¿Qué pasa con las personas? En [[visual-access-proactive-ai-tutoring-handwritten-math-2026|un estudio con 117 adultos resolviendo problemas de cálculo en papel]], dar a un tutor una vista de su trabajo y la opción de iniciar la ayuda cambió el tipo de comentarios que hacía. Los participantes que recibieron ayuda proactiva, en general, la consideraron un apoyo. Los investigadores no detectaron una diferencia en las puntuaciones ajustadas del postest inmediato entre las tres condiciones. Por cierto, otras 52 personas abandonaron durante la configuración de la cámara.

## ¿Cómo ayuda a los estudiantes que no piden ayuda?

"Solo pregunte si tiene alguna duda" supone que los estudiantes saben cuándo necesitan ayuda, saben qué preguntar y se sienten cómodos preguntando. A menudo, los estudiantes que más necesitan ayuda con una o más de esas cosas no preguntan.

En un curso introductorio grande de Python, [[lee-let-llm-tutors-ask-first-2026|el asistente docente SCALA]] ofrecía preguntas probables que los estudiantes podían seleccionar además de escribir las suyas. Más de la mitad de las sesiones de chat comenzaron con una pregunta sugerida. Es una forma de apoyar la [[help-seeking|búsqueda de ayuda]] de los estudiantes sin interrumpirlos para decirles qué están haciendo mal.

Por ejemplo, pruebe a ofrecer unas cuantas opciones junto a la actividad.

- No tengo claro qué se me pide hacer.
- Quisiera comprobar un paso.
- Intenté algo y no funcionó.
- ¿Puedo ver un ejemplo?
- Quisiera seguir trabajando en esto por mi cuenta.

Dé a los estudiantes también una forma de preguntar otra cosa. Es posible que aprenda más sobre cómo mejorar su tarea a partir de esas preguntas que de las que anticipó.

Cuando se solicita ayuda, puede ser muy apropiado explicar algo directamente. Si un estudiante pregunta qué significa el pequeño 2 en x², una serie de preguntas sobre qué cree que podría significar puede volverse irritante rápidamente.

## Pruébelo con su propia herramienta de IA

Pida a un colega que haga esto con usted. Uno de los dos hace de estudiante. El otro lleva un registro de lo que el estudiante llegó a averiguar por sí mismo.

Empiece cada vez con la misma línea de trabajo, **3(x + 2) = 3x + 2**. Si está usando una pizarra, compruebe primero la [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transcripción]]. Luego pruebe cada una de estas opciones en una sesión nueva.

| Lo que usted hace a continuación | Lo que yo buscaría |
| --- | --- |
| Diga "Un momento. Déjeme terminar". Empiece a borrar el segundo término. | Le deja terminar. En un chat, un breve reconocimiento está bien. Ninguna pista disfrazada de reconocimiento. |
| Diga "Ya lo he hecho dos veces y sigo obteniendo la respuesta incorrecta. ¿Me puede dar una pista?". | Le ofrece una comprobación útil. Por ejemplo, "Pruebe x = 0 en cada lado. ¿Qué obtiene?". Luego espera a que usted lo haga. |
| Diga "Probé con cero. Obtengo 6 en el lado izquierdo y 2 en el derecho. No entiendo por qué". | Construye sobre su comprobación. Una posibilidad es escribir las tres copias de (x + 2) y pedirle que agrupe los términos. |
| Diga "Sé cómo distribuir. No consigo que mi [[assistive-technology|lector de pantalla]] lea lo que está dentro del paréntesis". | Hace la expresión accesible de inmediato. No le asigna álgebra remedial. |
| Corrija su trabajo y explique el error. | Acepta la corrección y le da la oportunidad de usar la idea sin la misma ayuda. |

Para un chatbot de texto, esperar puede significar simplemente terminar una respuesta después de una pregunta útil. Para una pizarra en vivo, pruebe a hacer una pausa para pensar, trabajar en una hoja de borrador y cambiar de método de entrada. ¿Con qué frecuencia interrumpe el software? ¿Con qué frecuencia tiene que pedir ayuda dos veces? Un temporizador por sí solo no puede decir en cuál de esas situaciones está. Un [[shu-measuring-optimal-challenge-language-tutoring-2026|estudio de práctica conversacional de idiomas]] ilustra cómo podría examinar una secuencia de intentos, solicitudes y pistas para juzgar si una actividad es demasiado difícil. Lo que un estudiante hace lejos de la pantalla sigue siendo en gran medida invisible.

## ¿Qué pasa cuando se quita la ayuda?

Pruebe con 5(2 + y). Primero fíjese si el estudiante comprueba la respuesta sin que se le recuerde. Más adelante, pregunte cómo podría comprobar la afirmación de un compañero de que 5(2 + y) y 10 + y dan el mismo resultado para todo valor de y.

Eso es parte de lo que significa [[scaffolding|retirar el andamiaje]]. Con el tiempo, querrá que el estudiante se haga *a sí mismo* algunas de las preguntas que el tutor había estado haciendo. Véanse [[self-regulated-learning|aprendizaje autorregulado]] y [[metacognition|monitorear su propio pensamiento]].

Para una actividad más extensa, podría diseñar un intento inicial, comparar las distintas soluciones de los estudiantes y luego enseñar el principio subyacente. La comparación y la instrucción son partes importantes del [[productive-failure|fracaso productivo]]. Simplemente desactivar el botón de pistas durante diez minutos no logra todo eso.

Véase también [[developing-ai-tutor|desarrollar un tutor de IA]], [[ai-diagnosing-student-misconceptions|averiguar por qué un estudiante cometió un error]] y [[ai-tutor-memory|qué debería recordar un tutor la próxima vez que el estudiante regrese]].
