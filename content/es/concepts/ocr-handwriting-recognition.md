---
title: "OCR y reconocimiento de escritura a mano"
created: "2026-12-19T12:36:06-05:00"
updated: "2026-12-19T12:36:06-05:00"
type: concept
confidence: medium
technology: [multimodal, intelligent-tutoring, cognitive-diagnosis]
assessment: [automated-assessment, assessment-validity, academic-integrity, feedback]
ethics: [accessibility, assistive-technology, privacy]
methods: [benchmark]
connected_concepts: [multimodal, automated-assessment, assessment-validity, cognitive-diagnosis, intelligent-tutoring, math-education, accessibility, academic-integrity, privacy]
connected_articles: [seong-vlm-overcorrection-handwritten-math-ocr-2026, hans-handwritten-answer-sheet-parsing-2026, gao-homework-in-the-wild-mllm-perception-2026, chowdhury-rubric-grading-handwritten-programming-2026, sun-edu-circuit-hw-handwritten-solutions-2026, llm-cognitive-diagnosis-handwritten-math, visual-access-proactive-ai-tutoring-handwritten-math-2026, penquiry-pen-based-llm-qa-2026, wright-transcription-not-generation-2026, genai-cybersecurity-ocr-multimodal-instruction-2025]
connected_faqs: [choosing-and-testing-educational-ai-models, ai-grading-fairness-reliability, ai-diagnosing-student-misconceptions, developing-ai-tutor, when-should-an-ai-tutor-help, ai-disabled-neurodivergent-learners, ai-monitoring-student-data]
translation_of: "concepts/ocr-handwriting-recognition"
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **El reconocimiento óptico de caracteres (OCR)** convierte la imagen de un texto en texto que se puede buscar, editar o escuchar en voz alta. El **reconocimiento de texto manuscrito** permite que el estudiantado trabaje en papel o en una pizarra digital y reciba [[feedback|retroalimentación]] sin tener que transcribir lo que escribió. Si el software pasa por alto un signo menos, un [[intelligent-tutoring|tutor de IA]] puede pasar los siguientes diez minutos explicando un error que el estudiante nunca cometió. También puede [[seong-vlm-overcorrection-handwritten-math-ocr-2026|corregir un error mientras lo copia]] y perder la oportunidad de ayudar. **Antes de actuar a partir de un comentario o una calificación, compruebe lo que el software leyó.**

## Preguntas para reflexionar

- Un estudiante escribe **3(x + 2) = 3x + 2**. Usted le toma una foto y le pide a una herramienta de IA que la copie exactamente. ¿Qué expresión prevé que aparecerá en el lado derecho? Pruébelo.
- Usted y la IA otorgan al estudiantado la misma puntuación en un problema que vale diez puntos. ¿Qué le convencería de que usted y la IA dieron crédito por el mismo trabajo?
- Un estudiante tacha una respuesta y escribe otra encima. ¿Qué partes querría ver si estuviera calificando la respuesta? ¿Y si estuviera tratando de averiguar cómo aprendió el estudiante a resolver el problema?
- Un estudiante puede escuchar un capítulo escaneado con un lector de pantalla. ¿Cómo comprobaría que el software lee las dos columnas en el orden correcto?

## Introducción

Supongamos que le pide a un colega que transcriba las respuestas escritas a mano de su estudiantado para que usted pueda calificarlas sin ver la letra de nadie. A mitad de camino, descubre que su colega ha estado corrigiendo algunas de las respuestas. ¿Cuánto más tiempo dedicaría a perfeccionar su [[rubrics|rúbrica]]?

Vuelva a mirar **3(x + 2) = 3x + 2**. Si el software cambia el lado derecho a **3x + 6**, acertó en el álgebra y erró en la respuesta del estudiante. ¿Por qué un tutor le pediría al estudiante que revise otra vez la propiedad distributiva si el trabajo que recibió mostraba al estudiante usándola correctamente?

[[seong-vlm-overcorrection-handwritten-math-ocr-2026|Seong y sus colegas]] encontraron este problema cuando pidieron a 15 [[multimodal|modelos de visión y lenguaje]] que transcribieran [[math-education|matemáticas]] escritas a mano. Incluso las instrucciones explícitas de dejar los errores intactos hicieron poco por resolverlo. Una transcripción puede coincidir con casi todos los caracteres de una página y aun así perder el único carácter que usted necesitaba ver.

## ¿Qué tiene que leer el software?

Puede que vea el término **reconocimiento de texto manuscrito (HTR)** para la conversión de escritura a texto. Leer una hoja de respuestas implica al menos tres decisiones, incluso cuando la letra es perfectamente legible.

- **Reconocer las marcas.** ¿Eso es un signo menos, una barra de fracción o una línea que el estudiante dibujó a través de una respuesta?
- **Determinar qué va con qué.** ¿La barra de fracción se extiende bajo toda la expresión? ¿A qué pregunta responde el trabajo en el margen? ¿Adónde apunta la flecha?
- **Decidir qué conservar.** ¿El estudiante reemplazó la respuesta o añadió otro paso? ¿El comentario a lápiz es del estudiante, de un compañero o del docente?

Estas decisiones dependen en parte de lo que usted planea hacer con el resultado. [[hans-handwritten-answer-sheet-parsing-2026|Wu y sus colegas]] marcaron las ubicaciones de borrones, tachaduras y escritura superpuesta en más de 5.000 imágenes de respuestas de matemáticas de estudiantes de octavo grado. Eliminar una respuesta tachada puede hacer que la respuesta final sea más fácil de leer. Si usted pidió al estudiantado que encontrara y corrigiera sus propios errores, acaba de eliminar parte de la evidencia que pidió.

Algunas aplicaciones extraen el texto y lo pasan a otro programa. Otras envían la imagen directamente a un [[multimodal|modelo multimodal]]. Con **tinta digital**, una aplicación puede registrar cada trazo de pluma mientras usted escribe. Una foto de una solución terminada puede dejarlo adivinando cuál de dos líneas vino primero. Una grabación puede mostrarle la secuencia. ¿Necesita tanta información para responder la pregunta del estudiante?

## ¿Cuándo ayuda el reconocimiento?

**Hacer accesible una lectura.** Si todavía tiene el documento fuente accesible, compártalo. Si lo único que tiene es un escaneo y no puede seleccionar una palabra en él, pruebe el OCR. Luego escuche el resultado. ¿El lector de pantalla interrumpe la primera columna a mitad de una oración para leer hacia la segunda? Revise también los encabezados, las tablas y las ecuaciones. La [guía del W3C para revisar PDF escaneados](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7) ofrece varias formas de probar el orden de lectura. Que sea fácil de buscar dice muy poco sobre la [[accessibility|accesibilidad]] del resto del documento.

**Hacer una pregunta que es difícil de escribir.** Pruebe describir una curvatura particular en una de cuatro curvas de un gráfico. ¿Cuánto tardó? En [[penquiry-pen-based-llm-qa-2026|Penquiry]], el estudiantado podía usar un lápiz para señalar la parte del material sobre la que tenía una pregunta. En un laboratorio de ciberseguridad, [[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel y sus colegas]] encontraron que extraer el texto de una diapositiva funcionaba bien para instrucciones con mucho texto. Un modelo que también podía ver la diapositiva manejaba mejor el material visualmente complejo.

**Recibir ayuda mientras se trabaja en papel.** [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar y sus colegas]] le dieron a un [[intelligent-tutoring|tutor de IA]] una vista de cámara del trabajo de cálculo escrito a mano. El tutor revisó el trabajo del estudiantado con más frecuencia. En este experimento con 117 adultos, los investigadores no encontraron una diferencia estadísticamente significativa en las puntuaciones de las pruebas posteriores entre los grupos con y sin la vista de cámara. Poder ver el trabajo cambia lo que hace el tutor. Si el estudiantado aprende más es una pregunta aparte.

## ¿Dejó el estudiantado la respuesta en blanco?

En un preprint sobre 48 exámenes de programación escritos a mano, [[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury y sus colegas]] encontraron que un sistema omitió o colocó mal **13% de las respuestas** al convertir los papeles en texto. Algunas respuestas terminaron bajo la pregunta equivocada. Piense en qué ocurre si el software asigna un cero a una respuesta vacía y solo señala los casos en los que no está seguro de cuántos puntos otorgar.

¿Y si las [[automated-assessment|calificaciones automatizadas]] coinciden con las suyas? [[sun-edu-circuit-hw-handwritten-solutions-2026|Sun y sus colegas]] compararon transcripciones y calificaciones en más de 1.300 soluciones escritas a mano de problemas de circuitos. Un modelo podía malinterpretar un paso y aun así obtener la puntuación correcta si las reglas de puntuación no asignaban puntos a ese paso. Ahora suponga que usa el mismo sistema para dar [[feedback|retroalimentación]] sobre cómo resolver el problema. Ese paso podría ser justo lo que usted necesitaba comentar.

Esa es una cuestión de [[assessment-validity|validez de la evaluación]]. ¿Cuánta confianza debería tener en una conclusión sobre el razonamiento de un estudiante cuando la evidencia en que se basa pudo haber cambiado en el camino hacia quien califica?

## Pruébelo con su propia herramienta de IA

Invente tres versiones del mismo problema. Escriba una solución correcta. En la segunda, cometa un error plausible. En la tercera, tache ese error y corríjalo. Guarde una copia de cada una. Use una cuenta de prueba con la misma configuración que tienen sus estudiantes.

1. Envíe cada versión como una foto. Compare el trabajo que muestra la herramienta con el original. Si no puede ver qué usó el corrector, dígalo al informar los resultados. Un chatbot puede producir una transcripción diferente cuando le pide copiar el trabajo por separado.
2. Escriba el mismo trabajo como texto, con los errores incluidos. Si la respuesta cambia, repita ambas pruebas. Compruebe con qué frecuencia cambia la respuesta incluso cuando envía exactamente lo mismo.
3. Pruebe una foto tomada en ángulo, una marca tenue a lápiz y una respuesta que continúa al reverso. Cambie una cosa a la vez. ¿Qué cambio le habría costado puntos a un estudiante?

¿Cuánta diferencia puede hacer una foto? En el preprint [[gao-homework-in-the-wild-mllm-perception-2026|Homework in the Wild]], la precisión en 15 modelos cayó en un promedio de **34 puntos porcentuales** cuando los investigadores reemplazaron problemas digitales limpios por fotos que el estudiantado había tomado de esos mismos problemas. Esa es una diferencia en la precisión de resolución de problemas en un [[benchmark|punto de referencia]]. Incluye dificultades como separar las preguntas impresas de las anotaciones del estudiantado.

Suponga que un estudiante escribe **−(x + 2) = −x + 2**. ¿Por dónde empezaría a buscar el problema? Las primeras cuatro preguntas de abajo se refieren a la sesión de tutoría. Para responder la última, dé al estudiante otra oportunidad de trabajar de forma independiente.

| Qué comprobar | Qué podría preguntar |
| --- | --- |
| Reconocimiento | ¿El sistema conservó los dos signos menos y el signo más del lado derecho? |
| Interpretación | ¿Leyó el primer signo menos como aplicado a todo lo que está entre paréntesis? |
| Diagnóstico | ¿Qué evidencia distinguiría un desliz de copia de una incomprensión de los números negativos? |
| Respuesta | ¿La pista le dio al estudiante la oportunidad de encontrar y reparar el error? |
| Aprendizaje | ¿Puede el estudiante simplificar −(y − 3) mañana sin una pista? |

Incluso una copia perfecta deja espacio para un mal [[cognitive-diagnosis|diagnóstico]]. En [[llm-cognitive-diagnosis-handwritten-math|MathCog]], los modelos a veces sacaban conclusiones sobre las habilidades del estudiantado a partir de muy poca evidencia, incluso citando pasos que no estaban. Pruebe preguntar al estudiante: «¿Cómo pasaste de esta línea a la siguiente?»

## Implicaciones para la práctica

- **Profesorado.** Revise el original antes de asignar un cero por un trabajo no entregado. Indique al estudiantado cómo señalar una respuesta mal leída y quién la revisará. Si el sistema perdió la respuesta de un estudiante, revise esa pregunta en los demás papeles. No haga que cada estudiante descubra el problema y apele por separado.

- **Estudiantado.** Si el tutor empieza a explicar un paso que usted nunca dio, encuentre la primera línea donde su copia difiere de la suya. Señale la diferencia. Si hay una calificación de por medio, pida al docente que compare el trabajo entregado con la copia que usó quien calificó.

- **Diseñadores instruccionales y desarrolladores de profesorado.** Dé a sus colegas un escaneo y el texto extraído. Pídales que la mitad del grupo responda a cada versión antes de comparar notas. ¿Qué comentarios tendría que retirar? Inténtelo de nuevo con una tabla de laboratorio o un párrafo en el que el software omitió la palabra *no*.

- **Desarrolladores de software educativo.** Permita que el estudiantado compruebe el trabajo reconocido antes de enviarlo. Haga posibles las correcciones por teclado y con [[assistive-technology|tecnología de asistencia]]. Muestre a quien revisa el original junto a la transcripción. Asigne códigos separados a «no se pudo leer» y «en blanco». Derive el trabajo ilegible a una persona antes de puntuarlo. Mantenga las correcciones propuestas separadas de la respuesta enviada.

- **Administradores.** Pida a los proveedores que demuestren el proceso con los dispositivos, idiomas, sistemas de escritura y tipos de trabajo del curso que usa su estudiantado. Averigüe quién tiene que volver a escanear o transcribir el trabajo y cuánto tiempo lleva. Ofrezca otra vía de entrega y una forma de apelar.

- **Profesorado y desarrolladores.** Para proteger la [[privacy|privacidad del estudiantado]], permita que el estudiantado comparta solo el problema con el que necesita ayuda. Explique qué se guarda, quién puede reproducirlo y cuándo se elimina. Una solicitud de ayuda con una línea rara vez requiere una grabación de toda la sesión de estudio.

## Concepciones erróneas comunes

**«Si la respuesta del estudiante está mal en la pantalla, debe estar mal en el papel.»** Mire primero el trabajo entregado. Un signo menos tenue puede desaparecer en una foto. Un modelo también puede insertar uno. Si no puede decir cuál de las dos cosas pasó, pida al estudiante que le explique el paso antes de asignar más práctica.

**«Una rúbrica de calificación mejor se encargará de esto.»** Una [[rubrics|rúbrica]] puede especificar cuántos puntos gana una explicación. No puede recuperar la explicación del reverso de la hoja. Intente calificar una copia verificada de la respuesta y luego la copia del software con las mismas reglas de puntuación. Una diferencia en las marcas le da una razón para comprobar la transcripción antes de revisar los criterios.

**«Exigir trabajo escrito a mano saca a la IA de la tarea.»** Intente fotografiar su propia tarea y pedirle a una herramienta de IA una solución. Una entrega escrita a mano le dice cómo se registró la respuesta. Pida al estudiantado que explique una decisión que tomó o que adapte su solución cuando usted cambia una condición.

**«El programa de la asignatura dice que no se permite la IA, así que el estudiantado no puede usar OCR.»** [[wright-transcription-not-generation-2026|Wright sostiene]] que una política de [[academic-integrity|integridad académica]] debería distinguir la conversión del propio trabajo de un estudiante a otro formato de aportar las ideas o la solución. Deje clara la diferencia para la tarea. Por ejemplo: «Puede convertir su explicación escrita a mano a texto y corregir cualquier error de copia. Elija la evidencia y escriba la explicación usted mismo». Compruebe que el estudiantado pueda desactivar las sugerencias y reescrituras sin perder la función de transcripción.
