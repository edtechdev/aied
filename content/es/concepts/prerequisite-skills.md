---
title: "Habilidades prerrequisito"
created: "2026-12-25T18:20:39-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
confidence: medium
foundations: [curriculum-design]
pedagogy: [prior-knowledge, expectancy-value-theory, cognitive-apprenticeship, deskilling, scaffolding]
assessment: [evaluative-judgment]
ethics: [accessibility]
connected_concepts: [prior-knowledge, curriculum-design, evaluative-judgment, cognitive-apprenticeship, expectancy-value-theory, deskilling, scaffolding]
connected_articles: [valenzuela-ibarra-bottleneck-skills-curricular-design-2026, salameh-cognitive-delegation-boundaries-2026, generative-ai-guardrails-harm-learning, faraon-learning-cannot-be-delegated-genai-2026, goh-mastery-frontier-prerequisite-placement-2026]
connected_faqs: [designing-ai-into-learning, redesign-assessment-ai-era, verify-ai-output, reducing-over-reliance, skills-before-delegating-to-ai]
translation_of: concepts/prerequisite-skills
source_updated: "2026-12-21T04:17:18-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-25"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> Una **habilidad prerrequisito** es algo que quien aprende necesita hacer mientras aprende otra cosa. Una **habilidad cuello de botella**, en un enfoque propuesto para el [[curriculum-design|diseño curricular]] del uso de IA, contiene un paso que quien aprende necesita para el aprendizaje posterior pero puede saltarse incluso al comprobar correctamente una respuesta de IA. La distinción importa al decidir qué partes de una tarea necesita practicar el estudiantado.

## Preguntas para reflexionar

- ¿Qué paso de un problema que enseña realiza ahora tan rápido que a veces olvida explicarlo?
- Cuando el estudiantado tiene dificultades en el segundo curso de una secuencia, ¿qué se encuentra reenseñando del primero?
- ¿Qué puede decir sobre la capacidad de un estudiante para resolver una ecuación si sabe que puede comprobar una solución propuesta?
- Piense en una herramienta que usa profesionalmente. ¿En qué momento de su formación le habría ayudado tenerla? ¿Qué práctica podría haberse perdido?

## Introducción

Un chatbot resuelve **3(x + 2) = 21** y da **x = 5**. Usted pide a un estudiante que verifique la respuesta. Sustituye 5, suma 2, multiplica por 3 y obtiene 21. Puede explicar exactamente por qué eso establece que 5 es una solución.

Ahora dele **4(x − 3) = 20**. ¿Dónde debería empezar?

Comprobar la primera respuesta requería aritmética y entender qué significa una solución. Encontrar una solución desde cero requiere elegir transformaciones que preservan la igualdad. Un estudiante puede tener éxito en la primera tarea y quedarse atascado en la segunda.

Ambas habilidades importan. ¿Cuál se supone que debía practicar el estudiantado? ¿Cuál necesitará cuando aprenda a reordenar una fórmula con varias variables?

## Trabajar hacia atrás desde la siguiente lección

El [[prior-knowledge|conocimiento previo]] incluye lo que quien aprende ya sabe, incluidas ideas que pueden interponerse. Un prerrequisito describe una relación entre una capacidad anterior y una tarea de aprendizaje posterior. Una habilidad enseñada en septiembre puede ser esencial en octubre, meramente conveniente en noviembre e irrelevante en diciembre.

[[valenzuela-ibarra-bottleneck-skills-curricular-design-2026|Valenzuela-Ibarra (2026)]] propone examinar cada operación dentro de una habilidad más amplia. Dos preguntas identifican un posible cuello de botella.

1. **¿Depende una tarea de aprendizaje posterior de la capacidad construida mediante esta operación?** Imagine que da al estudiantado el resultado terminado cada vez. ¿Podría seguir aprendiendo el procedimiento posterior, o debe llevar a cabo este paso como parte de aprenderlo?
2. **¿Puede el estudiantado comprobar competentemente un resultado proporcionado sin volver a realizar la operación?** Intente escribir la comprobación sólida más corta. Compare lo que hace realmente quien comprueba con lo que tenía que hacer quien produjo el resultado.

Dos respuestas afirmativas señalan una práctica que merece protegerse mientras quien aprende desarrolla la habilidad. Cuando una comprobación sólida exige volver a hacer la operación, la verificación en sí puede aportar práctica. El docente sigue necesitando evidencia de que el estudiante realizó la comprobación.

En un análisis de cinco cursos de negocios de primer semestre, el autor clasificó 27 de 124 operaciones como cuellos de botella. Algunos objetivos del programa combinaban operaciones que caían en categorías distintas. Un solo analista aplicó la prueba propuesta a documentos. Seguir al estudiantado hasta sus cursos siguientes ayudaría a establecer si las dificultades previstas surgen de verdad.

Un estudiante puede entender el valor de practicar un paso y aun así delegarlo cuando se le acaba el tiempo. La [[expectancy-value-theory|teoría de la expectativa-valor]] sugiere preguntar qué compite con esa práctica antes de suponer falta de interés.

## Dos formas en que la verificación puede quedarse corta

**Quien aprende todavía no puede decir si la respuesta es sólida.** [[salameh-cognitive-delegation-boundaries-2026|Salameh (2026)]] llama a esto *circularidad de la verificación*. Suponga que pide a un investigador principiante que compruebe una recomendación de IA de usar cierta prueba estadística. Si el estudiante aún no ha aprendido a identificar observaciones emparejadas, una indicación de «verificar el análisis» lo deja sin forma de evaluar una elección crucial.

**Quien aprende comprueba correctamente y aun así se pierde la práctica.** Un estudiante que ejecuta un conjunto de pruebas proporcionadas por el docente puede encontrar un defecto en un programa. Las pruebas pueden incluso señalar la función que falla. El estudiante ha tenido poca ocasión de decidir qué casos límite merecen una prueba. Si escribir pruebas es un objetivo, pida al estudiante que diseñe un caso antes de mostrarle la batería de pruebas.

El primer problema se refiere al [[evaluative-judgment|juicio evaluativo]] actual de quien aprende. El segundo se refiere a lo que exige la comprobación. Se puede abordar uno y dejar el otro intacto.

## ¿Qué ocurre cuando termina la asistencia?

[[generative-ai-guardrails-harm-learning|Bastani et al. (2025)]] estudiaron clases de matemáticas de secundaria. El estudiantado con acceso a una interfaz de chat general rindió mejor durante la práctica y peor en un examen posterior sin ayuda que el estudiantado del grupo de comparación. Un tutor diseñado con orientación docente y pistas evitó en gran medida esa desventaja posterior. El experimento ilustra por qué importa una segunda tarea independiente. No probó la clasificación de cuellos de botella propuesta.

[[faraon-learning-cannot-be-delegated-genai-2026|Faraon (2026)]] sugiere cambiar la división del trabajo a medida que se desarrolla la competencia. Una herramienta de IA puede demostrar un procedimiento, proponer un siguiente paso para que el estudiante lo evalúe y luego pedirle que elija el paso. En el [[cognitive-apprenticeship|aprendizaje cognitivo]], un docente también vigila la evidencia de que quien aprende está listo para asumir el control.

El software del curso puede ayudar a mapear dependencias. [[goh-mastery-frontier-prerequisite-placement-2026|Goh (2026)]] usó estudiantes simulados para investigar cómo seleccionar preguntas de ubicación que aclaren la preparación para varias habilidades a la vez. Un mapa verosímil es una hipótesis inicial. Pregunte a los docentes del curso siguiente dónde se atasca realmente el estudiantado.

Cuando el estudiantado tiene dificultades sin asistencia, busque evidencia de que alguna vez realizó el paso por su cuenta. Esa historia ayuda a distinguir la [[deskilling|pérdida de habilidades]] de una oportunidad perdida de aprender. Si el paso es nuevo, use el [[scaffolding|andamiaje]] para dar al estudiantado otro intento con la ayuda suficiente justa para empezar.

## Implicaciones para la práctica

- **Docentes.** Use un par de tareas breves. Pida al estudiantado que compruebe una respuesta propuesta y luego resuelva un problema cercano sin el paso proporcionado. Planifique práctica de seguimiento distinta para quienes tienen dificultades al comprobar, al producir o en ambas cosas.
- **Coordinadores de programa.** Lleve una tarea inicial y una tarea posterior a una reunión de departamento. Rodee con un círculo un paso que aparece dentro de la tarea posterior. Acuerde dónde practicará el estudiantado ese paso y cómo el siguiente docente reconocerá la preparación.
- **Diseñadores instruccionales.** Especifique qué operación necesita producir el estudiantado, cuál puede comprobar y cuál puede delegar. Preserve [[accessibility|apoyos de accesibilidad]] como la entrada de voz cuando la escritura a mano es incidental para el objetivo.
- **Tutores.** Si un estudiante se atasca, demuestre una decisión en otro ejemplo. Haga que el estudiante elija y explique el paso correspondiente en el problema original.
- **Investigadores.** Pida a dos docentes que clasifiquen operaciones de forma independiente. Siga a quienes aprenden hasta el curso posterior y compare sus dificultades con las dependencias previstas.

## Concepciones erróneas

**«Todo lo que aparece primero en el libro de texto es un prerrequisito.»** Pruebe a cambiar el orden. A veces dos capítulos usan el mismo ejemplo pero enseñan habilidades que se pueden aprender de forma independiente.

**«Un cuello de botella es el tema más difícil del curso.»** Un paso fácil puede merecer práctica frecuente si el estudiantado necesitará realizarlo con fluidez mientras atiende a una decisión más difícil.

**«Si los profesionales automatizan un paso, los principiantes pueden saltárselo.»** Pregunte qué percibe el profesional cuando la herramienta falla. La experiencia detrás de ese juicio puede ser una razón para conservar algunas oportunidades de práctica cuidadosamente elegidas.
