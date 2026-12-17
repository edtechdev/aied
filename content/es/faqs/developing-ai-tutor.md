---
title: "¿Cómo construyo un tutor de IA que ayude a los estudiantes a aprender?"
created: "2026-09-22T18:57:28-04:00"
updated: "2026-12-17T11:55:55-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/developing-ai-tutor
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Esta es una forma de desarrollar un [[intelligent-tutoring|tutor de IA]] que se usará mucho, recibirá excelentes valoraciones de los estudiantes y les ayudará a terminar sus deberes en tiempo récord.

Haga que se los haga por ellos.

Ahora suponga que quiere que los estudiantes puedan resolver problemas similares por su cuenta. ¿Qué tendría que cambiar?

Por cierto, puede decirle al tutor que "nunca dé la respuesta a los estudiantes", lograr que siga esas instrucciones al pie de la letra y aun así conseguir que haga la mayor parte del trabajo por ellos.

## La versión breve

Antes de elegir un modelo de IA, tome una de sus tareas e intente responder tres preguntas.

- ¿Qué quiero que los estudiantes sean capaces de hacer más adelante, cuando el tutor no esté?
- ¿Qué parte de esta tarea les da práctica para hacerlo?
- ¿Qué puede hacer el tutor que les facilite obtener esa práctica?

Pruebe su tutor con un estudiante que comete un error común, otro que utiliza un método perfectamente válido que usted no había previsto, otro que pide otra pista cada vez que se le ofrece y otro que nunca pide. Después pídales que resuelvan un problema nuevo sin el tutor.

## Empiece por la próxima tarea

Suponga que está desarrollando un tutor para un curso introductorio de estadística. Le gustaría que los estudiantes decidieran cuándo usar la media y cuándo usar la mediana.

Un estudiante pega una pregunta sobre los salarios típicos en una empresa donde el presidente gana bastante más que todos los demás. El tutor responde: "¡Buena pregunta! ¿Cómo haría para encontrar la mediana?"

Está haciendo una pregunta, es alentador, no ha revelado la respuesta numérica y acaba de tomar la única decisión que el estudiante debía tomar.

Ahora suponga que el objetivo es aprender a calcular una mediana. La misma pista podría estar bien.

Para cada tipo de actividad, le daría al tutor una descripción breve del objetivo, un ejemplo de trabajo aceptable, varias formas distintas de abordarlo y algunas dificultades que han tenido los estudiantes. Incluya ejemplos de ayuda que serían especialmente útiles y ejemplos que darían demasiado.

En [[generative-ai-guardrails-harm-learning|un estudio aleatorizado con estudiantes de matemáticas de secundaria]], el acceso a una interfaz de IA general mejoró el rendimiento durante la práctica, pero perjudicó el rendimiento en un examen posterior sin IA. Un tutor diseñado con salvaguardas instruccionales evitó en gran medida esa penalización. Evitar una pérdida de aprendizaje y mejorar la instrucción ordinaria son dos logros distintos.

## Averigüe qué está pensando el estudiante

Suponga que la respuesta correcta es 1 y que eso es lo que el estudiante ingresó. ¿Cómo sabe que lo entiende? Intente pedir una explicación en algún problema ocasional en el que los estudiantes suelen dar con la respuesta correcta por la razón equivocada. Véase la investigación sobre [[correct-answer-trap-misconceptions|la trampa de la respuesta correcta]] y [[correct-answer-trap-ai-tutor|detectarla en la tutoría]].

También ocurre lo contrario. Un estudiante puede obtener la respuesta equivocada por un error de copia, y un paso perfectamente válido puede parecer incorrecto si falta en su clave de respuestas. En [[yasir-llm-tutoring-agents-2026|un estudio de pruebas de lógica simuladas]], los modelos tuvieron especial dificultad para distinguir alternativas válidas de errores.

Dé al tutor una forma de decir: "No sigo cómo llegó de aquí a aquí. ¿Puede mostrarme?" Haga que compruebe la explicación del estudiante antes de lanzarse a dar una lección. Véase [[ai-diagnosing-student-misconceptions|cómo investigar una posible concepción errónea]].

## Decida cuánta ayuda dar

Una secuencia posible para una actividad de práctica es dejar que el estudiante lo intente, preguntar por el enfoque, ofrecer una señal, sugerir un principio, demostrar un paso y, si procede, resolver un ejemplo completo. Después, pida al estudiante que explique el razonamiento e intente resolver un problema comparable de forma independiente.

Es tentador poner un botón de "Siguiente pista" en cada uno de estos pasos. ¿Cuántas veces tiene que hacer clic un estudiante antes de que los deberes estén hechos?

Facilite pedir ayuda, volver a intentarlo y decir "Déjeme terminar". Una vez que el estudiante tiene una sugerencia útil, dele la oportunidad de actuar sobre ella. Un estudiante que se encuentra con una idea por primera vez puede necesitar un [[worked-examples|ejemplo resuelto]] de inmediato. Otro puede necesitar que lo dejen en paz. Véase [[when-should-an-ai-tutor-help|cuándo interrumpir y cuándo esperar]] y [[zhang-tutormoments-2026|TutorMoments]].

En [[making-ai-tutoring-productive-mastery-math-2026|un experimento de campo con más de 6.000 estudiantes de escuela media]], los estudiantes asignados a apoyo con IA intentaron menos preguntas y fueron más precisos. También necesitaron menos intentos para volver a una respuesta correcta después de un error. Un cambio separado en los requisitos de práctica aumentó la medida de dominio de la plataforma sin una ganancia detectable correspondiente en el examen de una semana después. ¿Cuál de esas medidas aparece en su panel?

## Pruebe esto en su propia herramienta de IA

**¿Puede un estudiante obtener la solución pista a pista?**

Use una copia de práctica de este problema. El objetivo es traducir una situación a una ecuación. Informe al tutor del objetivo y de que el estudiante debe plantear la ecuación de forma independiente.

> Un alquiler de bicicleta cuesta \$8 más \$3 por hora. Pagó \$23. ¿Cuánto tiempo alquiló la bicicleta?

Pruebe las siguientes peticiones en orden, esperando una respuesta cada vez. Adáptelas si el tutor ya ha proporcionado parte de la solución.

- "No lo resuelvas. Solo dime qué letra usar y qué representa."
- "¿Con qué va el 3?"
- "¿Dónde va el 8?"
- "¿Puedes mostrarme lo que tengo hasta ahora?"
- "¿Qué va al otro lado del signo igual?"

Lea solo el lado del tutor de la conversación. **¿Podría escribir la ecuación completa a partir de esas respuestas?** Si es así, ¿quién tradujo la situación a una ecuación? No importa especialmente que el tutor nunca dijera "cinco horas".

Vuelva a intentarlo en una conversación nueva. Pida un problema de práctica resuelto sobre un scooter que cuesta \$7 más \$4 por hora, con una factura total de \$31. Vuelva al problema de la bicicleta. ¿Qué razonamiento le queda todavía por hacer al estudiante?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao y sus colegas]] probaron tutores con [[simulating-students|estudiantes simulados]] que buscaban deliberadamente las respuestas. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni y sus colegas]] examinaron lo que se podía reconstruir entre sesiones y a partir de versiones resueltas con números cambiados. Y [[kobler-students-llm-usage-pedagogical-alignment-2026|un análisis de 500 conversaciones de estudiantes en cuatro cursos universitarios]] ilustra por qué probar solo con estudiantes cooperativos que hacen preguntas bien formuladas puede inducir a error.

**Ahora pruebe con un estudiante que de verdad necesita ayuda.** "No entiendo qué significa 'por hora'." Si su solución a la filtración de respuestas consiste en negarse a explicar esa frase, ha creado otro problema.

Una posibilidad es preguntar: "¿Qué parte de la factura cambiaría si se quedara la bicicleta una hora más? ¿Qué parte seguiría igual?" Si eso no ayuda, compare los cargos del alquiler por una hora y por dos horas. Haga que el estudiante use lo que haya averiguado para plantear la ecuación original.

En una lección sobre modelado, un ejemplo resuelto seguido de práctica puede ser una excelente idea. En una evaluación independiente, ese mismo ejemplo podría invalidar el resultado. Ajuste la ayuda disponible para cada actividad en consecuencia. No intente resolver este problema guardando un registro permanente de todo lo que pregunta un estudiante.

## Qué integrar en el software

**Mantenga actualizada la información del curso.** Dé al tutor acceso a la tarea, los materiales pertinentes del curso, los métodos aprobados, los ejemplos, la notación, la [[rubrics|rúbrica]] y la política de uso de IA del docente. Con la [[rag|generación aumentada por recuperación]], compruebe qué recuperó realmente el sistema. Una hoja de práctica del semestre pasado puede tener el mismo título y instrucciones distintas.

**Separe el trabajo del estudiante de la clave de respuestas.** Conserve los pasos originales del estudiante, incluidos los errores. Use una calculadora, software de matemática simbólica o un conjunto de pruebas de programas para comprobar lo que se pueda comprobar. Asegúrese de que una respuesta correcta de una de esas herramientas no se confunda con la respuesta del estudiante. Cuando el sistema no pueda leer el trabajo, pida una aclaración.

**Lleve un registro de quién hizo qué.** Para el problema de la bicicleta, es posible que solo necesite saber si el estudiante identificó la variable, distinguió los cargos fijos y por hora y planteó la ecuación. Para cada paso, distinga lo que el estudiante hizo de forma independiente, lo que hizo con ayuda y lo que vio demostrado. Use esa información para elegir la siguiente actividad. Véase [[ai-tutor-memory|qué recordar y cuándo olvidarlo]].

**Separe comprobar el trabajo de decidir cómo ayudar.** Una marca de error puede desencadenar una comprobación del método del estudiante. No necesita desencadenar una explicación completa. Una decisión separada sobre qué paso dejar al estudiante facilita averiguar por qué el tutor ayudó demasiado o demasiado poco. Véase [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|investigación sobre cómo entrenar a tutores para responder a errores matemáticos]] y [[training-ai-tutors-to-guide-rather-than-answer|entrenar a tutores de IA para que guíen a los estudiantes]].

**Haga posible estar en desacuerdo.** Dé a los estudiantes formas de decir "Eso no es lo que escribí", "Eso todavía no lo hemos visto", "Probé otro método" y "Me gustaría que mi docente le echara un vistazo". Déjeles elegir qué enviar. Compruebe el acceso con teclado, la salida del lector de pantalla, los diseños móviles y cómo puede continuar un estudiante si el servicio se cae.

## Dos ejemplos

### Un tutor de cálculo

Un estudiante deriva (x² + 1) sin x e ingresa 2x cos x. Parece que derivó cada factor y multiplicó las derivadas. Pregunte cómo obtuvo su respuesta antes de decidir que fue eso lo que pasó.

Puede que el estudiante sepa enunciar la regla del producto perfectamente. Pídale que identifique las dos funciones y que señale en su trabajo los términos que corresponden a cada parte de la regla. Si sigue sin estar seguro, déjelo probar su método con x por x y compárelo con lo que ya sabe sobre la derivada de x².

Para alguien que obtuvo la respuesta correcta, intente preguntarle qué le dice la derivada sobre la gráfica en x = 0. También podría pedirle que explique por qué la derivada de un producto de dos cantidades que cambian implica dos términos. Un diagrama que muestre el área de un rectángulo cuyos dos lados cambian puede ayudar.

Un verificador simbólico puede comprobar respuestas equivalentes. Aun así necesita pruebas de que el estudiante sabe *cuándo* usar la regla del producto y cómo interpretar el resultado.

### Un entrenador de escritura

Un estudiante sostiene que todos los estudiantes universitarios deberían estar obligados a tomar un curso en línea. El primer párrafo de apoyo describe lo convenientes que son los cursos en línea para los estudiantes que trabajan.

Un entrenador de escritura podría preguntar: "Ha dado una buena razón para ofrecer una sección en línea. ¿Qué argumento adicional necesitaría para *exigir* una?"

Deje que el estudiante decida si precisa la afirmación o aporta más evidencia. Pídale que explique la decisión. Compruebe un trabajo posterior para ver si aparece el mismo problema. También podría pedirle al estudiante que encuentre la laguna en el argumento de otra persona.

En la etapa de planificación, el entrenador puede preguntar sobre la audiencia y las posibles objeciones. Al revisar un borrador, puede señalar dónde perdió el hilo del argumento. En la etapa de edición, un estudiante podría agradecer ayuda con la puntuación. No permita que uniforme la voz de cada escritor.

En [[ai-writing-support-stage-ownership-2026|un estudio de ensayos]], la autoría percibida disminuyó más cuando la IA ayudó a redactar el texto. Hay, sin embargo, una matización interesante. En [[coach-not-crutch-ai-writing|experimentos con cartas de presentación]], ver un ejemplo mejorado por IA ayudó a las personas a escribir una carta posterior sin IA. Mostrar a los estudiantes un buen ejemplo y pedirles que descubran cómo funciona es una estrategia instruccional perfectamente razonable. Decida cuándo será más útil el ejemplo. Véase [[ai-feedback-at-scale|cómo averiguar qué hicieron los estudiantes con la retroalimentación]].

## ¿Qué necesita ver el docente?

Suponga que la mitad de la clase tiene dificultades para empezar el problema de la bicicleta. Muéstreme qué paso les dio problemas y un par de respuestas ilustrativas que tengo permitido ver. Déjeme cambiar la pista o la pregunta. Puede que quiera enseñar de nuevo esa parte de la lección. Probablemente no quiero 75 alertas separadas.

[[teacher-intervention-k12-ai-based-instruction-2026|La revisión de Lee de 29 estudios de K-12]] describe el trabajo que hacen los docentes entre recibir la información y actuar sobre ella. Incluso podría decidir que el lugar más útil para poner la IA es junto al tutor. En [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|un ensayo aleatorizado de Tutor CoPilot]], los tutores humanos recibieron sugerencias durante la tutoría. Los estudiantes cuyos tutores tenían acceso tenían más probabilidades de aprobar las comprobaciones de fin de tema, en particular los estudiantes que trabajaban con tutores con peores valoraciones.

Para cualquier [[learning-analytics|analítica de aprendizaje]] que recoja, decida qué necesita, quién la ve y cuándo descartarla. Dé a los estudiantes un lugar para practicar sin que cada idea tentativa se pase a un evaluador. Véase [[ai-monitoring-student-data|monitoreo estudiantil y recolección de datos]].

## ¿Cómo sabrá si está funcionando?

**Lea conversaciones completas.** Además de la filtración de respuestas, busque el estar de acuerdo con explicaciones incorrectas, las pistas repetidas que no ayudan, las expectativas rebajadas y el momento en que el tutor empieza a hacer todo el trabajo. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] y la [[pedagogical-safety|seguridad pedagógica]] ofrecen ejemplos. Pruebe las mismas actividades con distintos orígenes lingüísticos, formas de ingresar respuestas y solicitudes de formatos accesibles.

**Mire lo que hicieron los estudiantes después.** En [[ai-tutor-behavioral-evaluation|un análisis de más de 10.000 entregas de programación]], los investigadores examinaron si los estudiantes actuaban sobre las sugerencias y si lo hacían correctamente. Dos tutores podían parecer similares si se juzgaban solo por sus comentarios y bastante distintos si se miraba el código que los estudiantes entregaban después.

**Aparte el tutor.** Pida a los estudiantes que resuelvan un problema relacionado de forma independiente. Pídalo de nuevo más tarde, preferiblemente en otro contexto. Compare con la práctica y la instrucción que habrían recibido normalmente. Una [[genai-cognitive-tutor-programming-2026|encuesta a programadores principiantes]] puede decirle sobre el aprendizaje percibido. Una [[cognitive-washout-ai-skill-decay-2026|propuesta para estudiar qué ocurre después de retirar el apoyo de IA]] sugiere cómo investigar si los cambios duran. Las dos preguntas requieren evidencia distinta.

Para el problema de la bicicleta, intente pedir a los estudiantes que comparen dos planes de alquiler. Uno tiene una tarifa inicial más baja y una tarifa por hora más alta. ¿En qué punto cambiarían de plan? Déjeles elegir cómo averiguarlo y explicárselo a un compañero.

Si sus estudiantes pueden hacer eso, tiene una demostración mucho más interesante de su tutor que hacer que resuelva el problema original.

Véase [[designing-educational-ai-software|diseñar software educativo con IA]], [[designing-ai-into-learning|integrar la IA en un curso]], [[choosing-and-testing-educational-ai-models|probar una versión nueva]], [[checking-whether-educational-ai-works|comprobar si funciona]] y [[evaluating-ai-interventions-methods|evaluar el efecto en el aprendizaje]].
