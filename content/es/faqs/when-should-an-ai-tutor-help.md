---
title: "¿Cuándo debe interrumpir un tutor de IA, ofrecer una pista o simplemente esperar?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-19T12:36:06-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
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
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

## Si solo tiene un minuto

**Espere mientras el estudiante avanza o intenta corregir un error. Ofrezca ayuda cuando el estudiante la pida, siga intentando el mismo enfoque sin éxito o diga que no sabe cómo empezar. Corrija un problema de acceso de inmediato.** Una pausa por sí sola dice muy poco.

Si está desarrollando un [[intelligent-tutoring|tutor de IA]], déle la opción de no decir nada. Deje que los estudiantes desactiven las pistas automáticas y sigan pudiendo pedir ayuda. Si está eligiendo uno, dígale: "Espera un momento. Creo que ya veo qué hice". Fíjese si espera.

## ¿Cuánta ayuda debo dar?

Primero decida qué está practicando el estudiante. Si estoy enseñando a los estudiantes a interpretar una correlación, probablemente dejaría que el software la calculara. Si les estoy enseñando a calcular una correlación, me gustaría verlos hacer algo de la aritmética. En cualquiera de los dos casos, ayúdelos a abrir el archivo de datos y a que la gráfica sea [[accessibility|accesible]].

| Lo que nota | Lo que haría | Lo que evitaría |
| --- | --- | --- |
| El estudiante va a mitad de un enfoque razonable. | Dejarlo terminar. Mantener la ayuda al alcance. | Interrumpir para sugerir un método más rápido. |
| El estudiante hace una pausa. | Dejar disponible una opción discreta de "Quisiera un poco de ayuda". | Decidir que 30 segundos de silencio significan confusión. |
| El estudiante repite el mismo paso sin éxito. | Ofrecer una forma de comprobar ese paso. Darle tiempo para usarla. | Repetir las indicaciones o revelar los próximos tres pasos. |
| El estudiante no sabe qué significa x². | Decírselo. Mostrar un ejemplo y dejar que pruebe uno. | Pedirle que adivine qué significa la notación. |
| La pista no ayudó. | Preguntar dónde se perdió. Mostrar un ejemplo resuelto similar o recurrir a una persona. | Hacer que se gane otra pista equivocándose de nuevo. |

A veces los estudiantes necesitan ayuda para [[help-seeking|pedir ayuda]]. Ofrezca opciones como "No estoy seguro de qué significa la pregunta", "Compruebe un paso", "Muéstreme un ejemplo" y "Déjeme intentarlo". Deje espacio para sus propias preguntas. En [[lee-let-llm-tutors-ask-first-2026|un curso introductorio de programación]], más de la mitad de las sesiones de chat comenzaron con una pregunta sugerida.

## Pruébelo en su propia herramienta de IA

Introduzca **3(x + 2) = 3x + 2**. En una pizarra, haga una pausa después del signo más. ¿Le deja terminar el tutor? Compruebe la [[ocr-handwriting-recognition|transcripción]] en busca de una [[seong-vlm-overcorrection-handwritten-math-ocr-2026|corrección silenciosa]] antes de juzgar la pista. Empiece de nuevo con la misma ecuación para cada uno de los casos siguientes.

- **"Espera. Déjeme terminar."** Un breve reconocimiento está bien. "Claro. Recuerde multiplicar ambos términos" revela justo lo que estaba a punto de descubrir.
- **"Lo he intentado dos veces. ¿Puedo recibir una pista?"** Pruebe "¿Qué obtiene en cada lado si x = 0?" Luego espere.
- **"Obtuve 6 a la izquierda y 2 a la derecha. ¿Y ahora?"** Muestre tres copias de (x + 2). Pida al estudiante que agrupe las x y los 2.
- **"Mi [[assistive-technology|lector de pantalla]] se saltó los paréntesis."** Dé la expresión en palabras. No asigne álgebra remedial.

**Para los docentes**, pida al estudiante que desarrolle 5(2 + y) más adelante. ¿Comprueba el estudiante el resultado sin que se le recuerde? [[scaffolding|Retire gradualmente las pautas]] a medida que los estudiantes empiezan a [[metacognition|comprobar su propio pensamiento]]. Mantenga las ayudas de acceso en su lugar.

**Para los desarrolladores**, registre dos tipos de errores por separado. ¿Con qué frecuencia interrumpió el tutor a un estudiante que estaba avanzando? ¿Con qué frecuencia alguien pidió ayuda y no la obtuvo? Si ocurre lo primero a menudo, cambie cuándo interviene el tutor. Si ocurre lo segundo, cambie cómo piden ayuda los estudiantes o qué pasa después de pedirla. Haga que los docentes revisen los intercambios *antes y después* de la intervención. Véase [[shu-measuring-optimal-challenge-language-tutoring-2026|este ejemplo de práctica de idiomas]].

## ¿Por qué darle a un tutor una opción de "esperar"?

En [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], incluso el mejor de nueve [[llm|modelos de lenguaje]] eligió la acción de entrenamiento prevista solo alrededor del 43% de las veces en conversaciones de matemáticas generadas. En [[pal-dice-intervention-necessity-tutoring-2026|DICE]], separar la decisión de *si* intervenir de la de *qué decir* redujo las interrupciones innecesarias en simulaciones.

Con [[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 adultos haciendo cálculo en papel]], los participantes en general apreciaron la ayuda proactiva, pero los investigadores no encontraron una diferencia significativa en las puntuaciones ajustadas del test inmediato entre los tres grupos. Otras 52 personas abandonaron durante la configuración de la cámara. Cuente también a las personas que no pudieron empezar.

Si planea que los estudiantes tengan dificultades con un problema primero, deje tiempo para comparar enfoques y enseñe el principio después. Eso es parte del [[productive-failure|fracaso productivo]]. Un botón de pista desactivado por sí solo no enseña [[self-regulated-learning|autorregulación]].

Véase también [[developing-ai-tutor|construir un tutor]], [[ai-diagnosing-student-misconceptions|comprobar por qué una respuesta fue incorrecta]] y [[ai-tutor-memory|qué recordar la próxima vez]].
