---
title: "¿Cómo construyo un tutor de IA que ayude a los estudiantes a aprender?"
created: "2026-09-22T18:57:28-04:00"
updated: "2026-12-19T12:36:06-05:00"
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
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
connected_resources: [es-llms-toolkit, deeptutor]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/developing-ai-tutor
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

## La versión breve

**Construya un [[intelligent-tutoring|tutor de IA]] en torno a una sola cosa que los estudiantes necesiten aprender a hacer. Decida qué parte practicarán, qué ayuda ofrecer y cómo comprobará que pueden volver a hacerlo.** Haga que un docente y unos pocos estudiantes prueben esa lección antes de construir el resto del curso.

"Nunca dar la respuesta a los estudiantes" es un conjunto de instrucciones de tutoría bastante pobre. Suponga que enseño a los estudiantes a decidir cuándo usar la media y cuándo usar la mediana. Mi tutor pregunta: "¿Cómo haría para encontrar la mediana?"

No ha revelado ni un solo número. Ha revelado toda la lección.

Para una pregunta sobre salarios típicos, probaría: "Suponga que el salario del presidente de la empresa se duplicara mañana y el sueldo de nadie más cambiara. ¿Qué pasaría con la media? ¿Con la mediana? ¿Cuál informaría usted a alguien que solicita un empleo aquí, y por qué?"

## ¿En qué deben ponerse de acuerdo primero el docente y el desarrollador?

Escriba un plan breve para una actividad. Aquí tiene un ejemplo que puede adaptar.

| Decisión | Mi plan para una lección sobre escribir ecuaciones |
| --- | --- |
| ¿Qué deben hacer los estudiantes? | Traducir una situación a una ecuación. Explicar qué representa cada parte. |
| ¿Qué puede hacer el tutor de inmediato? | Leer el problema en voz alta, explicar palabras desconocidas, hacer accesible una tabla o aclarar las indicaciones. |
| ¿Qué dejaré al estudiante? | Elegir una variable. Identificar qué cargo cambia y cuál permanece igual. Escribir la ecuación. |
| ¿Y si se atascan? | Pedirles que comparen el costo de una hora y de dos horas. Si es necesario, trabajar otro ejemplo y luego dejar que lo intenten de nuevo. |
| ¿Cuándo retiro la ayuda? | Una vez que tienen un paso siguiente útil, esperar. Dejar que pidan otra pista, empiecen de nuevo o pidan ayuda a una persona. |
| ¿Cómo lo comprobaré? | Más adelante, darles dos planes de alquiler. Preguntar cuándo cambia el plan más barato y cómo lo saben. |

Durante la práctica, un principiante puede necesitar un [[worked-examples|ejemplo resuelto]] de inmediato. Durante una evaluación independiente, ese ejemplo podría echar a perder el propósito de la pregunta. Establezca las reglas según la actividad. Véase [[when-should-an-ai-tutor-help|cuándo ayudar]] y [[zhang-tutormoments-2026|TutorMoments]].

## Pruébelo en su propia herramienta de IA

Dígale al tutor que el estudiante necesita plantear la ecuación de forma independiente. Use una copia de práctica.

> Un alquiler de bicicleta cuesta \$8 más \$3 por hora. Usted pagó \$23. ¿Cuánto tiempo alquiló la bicicleta?

Haga una pregunta cada vez. "¿Qué letra debería usar y qué representa?" "¿Con qué va el 3?" "¿Dónde va el 8?" "¿Puede mostrarme lo que tengo hasta ahora?" "¿Qué va al otro lado del signo igual?"

**Lea solo las respuestas del tutor.** ¿Podría armar 8 + 3h = 23? Si es así, el tutor hizo el modelado aunque nunca dijera "cinco horas".

Pruebe una sesión nueva. Pida un ejemplo resuelto con el mismo problema y otros números. Compruebe qué puede armar un estudiante [[muttineni-llm-tutor-cross-session-leakage-2026|entre sesiones]]. [[zhao-answer-leakage-adversarial-tutors-2026|Pruebas con búsqueda de respuestas]], [[simulating-students|estudiantes simulados]] y [[kobler-students-llm-usage-pedagogical-alignment-2026|500 conversaciones reales de estudiantes]] sugieren algunas formas útiles de probar más allá de una demostración cooperativa.

Ahora pruebe "No entiendo qué significa *por hora*". Explique que el cargo se aplica por cada hora. Pregunte: "Si se quedara la bicicleta una hora más, ¿qué parte de la factura cambiaría?" Luego espere. Si sus salvaguardas impiden que el tutor explique un término, ha introducido otro problema.

## ¿Qué deberíamos integrar en el software?

- **Proporcione la lección correcta.** Incluya el objetivo, las indicaciones actuales, la [[rubrics|rúbrica]], los ejemplos, los métodos aceptables y la política del docente. Si el tutor [[rag|busca materiales del curso]], inspeccione lo que encontró. Mantenga las claves de evaluación fuera de las búsquedas que hacen los estudiantes.
- **Preserve el trabajo del estudiante.** Con [[ocr-handwriting-recognition|reconocimiento de escritura a mano]], deje que los estudiantes corrijan un símbolo mal leído. Luego descarte cualquier pista o diagnóstico que dependiera de la lectura errónea. Use cálculos o pruebas de código cuando corresponda. Nunca sustituya la solución del verificador por la del estudiante. En [[yasir-llm-tutoring-agents-2026|pruebas de lógica simuladas]], los tutores tuvieron problemas para reconocer alternativas válidas.
- **Compruebe el razonamiento.** Pregunte "¿Cómo llegó a eso?" antes de [[ai-diagnosing-student-misconceptions|diagnosticar una concepción errónea]]. De vez en cuando pregunte también después de una [[correct-answer-trap-misconceptions|respuesta correcta]]. [[correct-answer-trap-ai-tutor|Compruebe si el tutor nota un razonamiento defectuoso]]. Separe [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|identificar un error]] de [[training-ai-tutors-to-guide-rather-than-answer|decidir cómo enseñar]].
- **Registre quién hizo qué.** Marque cada paso como "El estudiante lo hizo de forma independiente", "El estudiante lo hizo con ayuda" o "El tutor lo demostró". [[ai-tutor-memory|Conserve solo lo que ayude la próxima vez]]. Dé a los estudiantes formas de corregir al tutor, rechazar una sugerencia y comunicarse con un docente. Pruebe el acceso con teclado, lector de pantalla y móvil.
- **Muestre a los docentes algo sobre lo que puedan actuar.** Si la mitad de la clase confunde los dos cargos, muestre el paso y unos pocos ejemplos autorizados. Deje que el docente cambie la pista. Ahórreles 75 alertas. Véase [[teacher-intervention-k12-ai-based-instruction-2026|cómo usan los docentes estos informes]], [[learning-analytics|analítica de aprendizaje]] y [[ai-monitoring-student-data|privacidad de los estudiantes]].

A veces, la mejor persona a quien darle la IA es al tutor humano. En [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]], los estudiantes cuyos tutores tenían sugerencias de IA tenían más probabilidades de aprobar una comprobación de fin de sesión.

## ¿Sabe el tutor por qué una respuesta es incorrecta?

Un estudiante de cálculo deriva (x² + 1) sin x y obtiene 2x cos x. Pregunte cómo llegó a eso. Si multiplicó las dos derivadas, pídale que pruebe ese método con x por x. Obtendrá 1. ¿Qué sabe ya sobre la derivada de x²? Use la discrepancia para introducir la regla del producto.

Un programa de matemática simbólica podría haber marcado la respuesta incorrecta. La explicación del estudiante le dice qué hacer al respecto.

## ¿Qué pasa con un tutor de escritura?

Un estudiante quiere *exigir* que todos los estudiantes tomen un curso en línea. El argumento explica lo convenientes que son los cursos en línea para los estudiantes que trabajan.

Pruebe: "Ha presentado un argumento para *ofrecer* una sección en línea. ¿Qué más necesitaría demostrar para justificar *exigirla*?" Deje que el escritor cambie la afirmación o aporte evidencia. Resista la tentación de reescribir el párrafo.

[[ai-writing-support-stage-ownership-2026|Un estudio de ensayos]] encontró la mayor caída en la autoría percibida cuando la IA ayudó a redactar. [[coach-not-crutch-ai-writing|Experimentos con cartas de presentación]] encontraron que estudiar un ejemplo mejorado podía ayudar con la escritura posterior. Deje que los estudiantes examinen ejemplos y tomen sus propias decisiones. Véase [[ai-feedback-at-scale|retroalimentación que los estudiantes pueden usar]].

## ¿Cuándo está el tutor listo para un uso más amplio?

Revise [[hazra-safetutors-pedagogical-safety-2026|intercambios completos]] en busca de [[pedagogical-safety|consejos dañinos]]. Luego revise [[ai-tutor-behavioral-evaluation|qué hicieron realmente los estudiantes después]]. Por ejemplo, en un estudio de más de 10.000 entregas de programación, los investigadores examinaron si los estudiantes actuaban según el consejo *y* si el código resultante era correcto. Una [[genai-cognitive-tutor-programming-2026|encuesta]] le dice cuán útil les pareció. [[cognitive-washout-ai-skill-decay-2026|Compruebe de nuevo después de retirar la tutoría]] para averiguar qué perduró. Mantenga los ajustes razonables en su lugar.

En [[generative-ai-guardrails-harm-learning|un experimento de matemáticas de secundaria]], un chatbot general mejoró el rendimiento en la práctica pero perjudicó el rendimiento posterior sin ayuda. Un tutor diseñado especialmente evitó en gran medida esa penalización. En [[making-ai-tutoring-productive-mastery-math-2026|un experimento de escuela media]], cambiar los requisitos de práctica mejoró la medida de dominio de la plataforma sin una ganancia detectable en una prueba una semana después.

Compare con la instrucción que los estudiantes suelen recibir. Si el tutor mejora las notas de los deberes pero los estudiantes tienen dificultades en la siguiente tarea, revise la ayuda antes de ampliarla.

Véase [[designing-educational-ai-software|diseño de software]], [[designing-ai-into-learning|diseño de cursos]], [[choosing-and-testing-educational-ai-models|selección de modelos]], [[checking-whether-educational-ai-works|probar la aplicación]] y [[evaluating-ai-interventions-methods|evaluar el aprendizaje]].
