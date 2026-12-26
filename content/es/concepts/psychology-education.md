---
title: Educación en psicología
created: "2026-11-17T15:00:00-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [assessment-validity]
level: [higher ed, graduate]
confidence: medium
audience: [instructors, curriculum designers, faculty developers]
connected_resources: [integrating-generative-ai-in-psychology-courses]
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [social-sciences-education, humanities-education, ai-literacy, assessment-validity, feedback, self-efficacy, student-ai-interaction]
connected_articles: [richmond-nicholls-genai-psych-feedback-ai-literacies, baudin-ai-generated-mcq-psychology-exams-2025, ai-tutor-statistical-programming-adoption-2026, akkurt-counselor-trainees-chatgpt-simulated-client-2025, armagan-bogatekin-ai-attitudes-psychology-trainees-2026, mental-health-literacy-students-llms-2026, reed-ai-literacy-ethical-judgment-scenarios-2026, critical-genai-use-predictors, hu-psychological-predictors-continued-chatgpt-use-2026, hawkins-feedback-literacy-ai-essay-writing, burke-ai-proliferation-college-students-replication-2026, integrating-generative-ai-in-psychology-courses, bernal-suarez-virtual-patient-suicide-risk-assessment-2026, toffolo-critical-ai-engagement-sotl-2026, li-resistance-feedback-counselor-training-2026, graham-virtual-client-simulation-psychology-2026]
translation_of: concepts/psychology-education
source_updated: "2026-12-25T08:25:55-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Educación en psicología** — la enseñanza de la psicología como disciplina: la secuencia introductoria y de métodos, el grado universitario y la formación clínica y de consejería que conduce al ejercicio profesional. Tiene la mayor literatura sobre IA de cualquier disciplina de esta base, y la mayor parte de esa literatura no estudia el [[curriculum-design|currículo]] de psicología en absoluto. El estudiantado de psicología es la muestra más accesible de la [[higher-ed|educación superior]]. Aporta las personas encuestadas para estudios genéricos sobre [[motivation|motivación]] y retroalimentación. Un conjunto más pequeño de estudios examina los cursos mismos: el diseño de la evaluación en una asignatura de segundo año, un [[intelligent-tutoring|tutor de IA]] en un curso de estadística, y la formación clínica donde la IA es a la vez herramienta y riesgo profesional. La distinción importa porque un hallazgo de que el estudiantado de psicología usa la [[generative-ai|IA generativa]] de una manera no es un hallazgo sobre cómo se enseña psicología.

## Preguntas para reflexionar

- El estudiantado de psicología es la muestra más fácil de reclutar en la educación superior, así que la mayoría de los estudios sobre «[[student-ai-interaction|estudiantes e IA]]» son en realidad estudios sobre estudiantes de psicología. ¿Qué podría decirle un hallazgo de un banco de participantes sobre su propio curso, y qué no podría decirle?
- Un banco de ítems generado puede ser fiable según estándares aceptables mientras evalúa casi nada por encima del recuerdo. ¿Qué importa más para la nota que obtiene su estudiantado: que las calificaciones sean consistentes o que los ítems midan lo que el título afirma?
- El estudio del R-Tutor induce al modelo a guiar en lugar de responder dentro de un curso de estadística. Si el tutor retiene la respuesta, ¿qué está enseñando que un [[conversational-ai|chatbot]] que responde no enseña?
- Las personas en formación de consejería practicaron con un cliente simulado que era complaciente, emocionalmente plano y culturalmente neutro. ¿Cuál de esos tres rasgos le preocuparía más en la primera sesión real de una persona en formación, y por qué?
- La formación clínica es donde una herramienta se convierte en una afirmación profesional y no en una ayuda de estudio: un sistema que recomienda un tratamiento está emitiendo un juicio sobre una persona. ¿Dónde trazaría la línea entre ambos, y quién en su programa debería trazarla?

## Introducción

La psicología ocupa una posición inusual en esta literatura. Aporta los métodos de la disciplina, sus constructos y la mayoría de sus participantes, y además enseña una materia cuyas habilidades nucleares —diseñar un estudio, leer un estadístico, juzgar evidencia— son las que más a menudo se acusa a la IA generativa de atajar. Esa combinación hace de la educación en psicología a la vez la disciplina mejor documentada de la literatura sobre IA y una de las menos estudiadas como currículo.

Separar ambas cosas es todo el problema de IA de la disciplina. Lo que se sabe sobre enseñar psicología es más estrecho de lo que sugiere el volumen de investigación: el diseño de la evaluación en el grado universitario, un tutor de IA en la secuencia de estadística, la formación clínica y de consejería donde la IA llega como pregunta profesional, y la evidencia de encuestas sobre lo que el estudiantado de psicología sabe y cree. Los estudios que usan estudiantes de psicología como muestra de conveniencia para una pregunta sobre estudiantes en general no son evidencia sobre la disciplina, y la diferencia merece nombrarse cada vez.

## Por qué la psicología domina la literatura

Tres condiciones explican el volumen. Los departamentos de psicología gestionan bancos de participantes, así que reclutar a unos cientos de [[undergraduate-education|estudiantes de grado]] para responder una encuesta casi no cuesta nada. La investigación sobre docencia y aprendizaje está bien establecida en la disciplina, lo que da al [[teacher-role|profesorado]] una vía para publicar trabajo a nivel de curso que medicina y derecho canalizan principalmente a través de la acreditación. Y los constructos que el campo estudia —motivación, autoeficacia, retroalimentación, [[critical-thinking|pensamiento crítico]]— son los mismos que la literatura sobre IA quiere medir, lo que convierte a la psicología en el lugar natural para desarrollar y validar instrumentos.

El resultado es una literatura en la que la disciplina es el escenario y no el tema. Una encuesta a 991 estudiantes de grado de cinco universidades, 300 de ellos con especialidad en psicología, le dice cómo usa la IA el estudiantado en general; no le dice si un título de psicología debería exigir un curso de estadística en el que la herramienta esté prohibida. Vale la pena hacer ambas preguntas, y la segunda es aquella para la que sirve la distinción.

## La evidencia a nivel de curso

El estudio de curso más claro es un [[assessment|diseño de evaluación]]. [[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond y Nicholls]] sustituyeron la [[peer-assessment|evaluación entre pares]] por ChatGPT en una «tarea de medios» de segundo año de psicología, en la que el estudiantado traduce un artículo publicado en una nota de prensa y un vídeo para un público lego, y el rediseño trata de lo que la tarea pide y no de si la herramienta está permitida.

La generación de evaluaciones es la segunda línea. [[baudin-ai-generated-mcq-psychology-exams-2025|Baudin]] hizo que ChatGPT-4 redactara 80 ítems de elección múltiple para un curso de Psicología Experimental y aplicó sobre ellos todo el aparato psicométrico con 120 estudiantes: consistencia interna aceptable, test-retest moderado, un 11,25 % de ítems con mala discriminación y una distribución de Bloom del 73,75 % de recuerdo frente al 8,75 % de análisis o evaluación. Los ítems eran evidencia fiable de que el estudiantado podía nombrar cosas, y mudos sobre si podía diseñar un estudio.

La estadística es la tercera línea, y la intervención mejor evidenciada. [[ai-tutor-statistical-programming-adoption-2026|Préau y colaboradores]] desplegaron un «R-Tutor» hecho a propósito dentro de un curso semestral de programación en R para estudiantes de grado de psicología en Tubinga, en un [[longitudinal-research|diseño longitudinal]] preregistrado, con el tutor inducido a guiar en lugar de responder.

**Un rediseño centrado en la verificación en un curso de grado.** Toffolo, Vaassens y Hargis (2026) rediseñaron dos tareas de un curso de psicología de tercer año para que el estudiantado generara un texto académico, comprobara sus fuentes frente a las lecturas del curso y reflexionara sobre su uso. Entre 51 estudiantes, la alfabetización autodeclarada en IA generativa subió de 79,88 a 93,76 y la evaluación crítica de 19,27 a 23,45, con ganancias totales mayores para quienes tenían menos experiencia; el diseño pre-post sin control no puede mostrar efectos causales ni duraderos ([[toffolo-critical-ai-engagement-sotl-2026|Toffolo et al. (2026)]]).

Un volumen editado aborda la misma pregunta curso a curso, y no estudio a estudio. [[integrating-generative-ai-in-psychology-courses|Integrar la IA generativa en los cursos de psicología]] reúne veintiún relatos de la Society for the Teaching of Psychology, organizados según el curso que un docente está a punto de impartir. Cubre cursos fundamentales y transversales, clínicos y de consejería, y [[research-methods-aied|métodos de investigación]] con estadística. Sus capítulos son informes de profesionales y no estudios, y su evidencia es desigual. Aun así, aportan lo que la literatura experimental de aquí no puede, a saber, diseños que se pusieron en marcha en aulas concretas. Tres compromisos se repiten en ellos. El acceso se dosifica para que los estudiantes tengan con qué juzgar la herramienta. Se exige verificación y se hace visible. Y el juicio del docente sobre cuándo no usar la herramienta se trata como el resultado previsto.

## Formación clínica y de consejería

La psicología clínica es donde la IA entra como pregunta profesional y no como ayuda de estudio. Los dos estudios que siguen se dividen por esa línea: uno sobre qué le hace un cliente simulado a la persona en formación, y otro sobre cuánto difieren entre sí las personas en formación.

[[akkurt-counselor-trainees-chatgpt-simulated-client-2025|Akkurt, Maurya y Brown]] usaron GPT-4o como cliente simulado para personas en formación de consejería. Nueve transcripciones y un grupo focal de cuatro personas es evidencia escasa, pero el patrón es específico: el [[simulation|simulador]] redujo la ansiedad por el desempeño y aumentó la confianza, mientras que el cliente aceptaba con demasiada facilidad, no tenía matiz emocional y se mantenía culturalmente neutro, eliminando justamente la resistencia y las dinámicas identitarias que la formación en consejería existe para practicar.

[[armagan-bogatekin-ai-attitudes-psychology-trainees-2026|Armagan-Bogatekin]] modeló a 286 estudiantes de psicología y personas en formación de psicoterapia en seis dominios y encontró de tres a cuatro clases latentes en cada uno. No existe la persona en formación media: el escepticismo, la ansiedad de aprendizaje, la ansiedad laboral y la preocupación por el riesgo forman perfiles separados, y los perfiles difieren según si la herramienta es una ayuda de retroalimentación o un recomendador de tratamiento.

Un segundo estudio de cliente simulado pasa de la ansiedad a la evaluación. [[bernal-suarez-virtual-patient-suicide-risk-assessment-2026|Bernal-Suárez y González-Martín (2026)]] hicieron que 21 estudiantes de último año entrevistaran a un paciente simulado con [[llm|LLM]] y puntuaran el cribado de Columbia: la confianza subió, pero el 38,1% situó al paciente por debajo de la categoría de alto riesgo, y la codificación de las transcripciones repartió los errores entre preguntas que nunca se hicieron y revelaciones que después se retractaron.

Para la evaluación de grado y no para la formación clínica, [[graham-virtual-client-simulation-psychology-2026|Graham et al. (2026)]] insertaron un cliente virtual con animación digital y voz de IA en un examen sumativo de elección múltiple con 62 estudiantes de psicología. La usabilidad fue alta y las valoraciones en su mayoría positivas, pero la eficacia de aprendizaje percibida no se asoció con el rendimiento académico ni con la implicación con la materia; los autores leen el modelo como viable para la evaluación y no como evidencia de mejor aprendizaje.

**La retroalimentación de supervisión puede escalarse con un modelo abierto ajustado.** Li, Xie y Lan (2026) entrenaron un supervisor de retroalimentación consciente de la resistencia sobre respuestas de consejeros anotadas por expertos y lo probaron en un ensayo aleatorizado de tres grupos con consejeros en ejercicio; la retroalimentación estructurada completa mejoró las cuatro dimensiones de práctica calificadas por el supervisor, mientras que una puntuación por sí sola no lo hizo ([[li-resistance-feedback-counselor-training-2026|Li et al. (2026)]]). El ensayo evalúa formación profesional continua y no cursos de pregrado, y sus resultados son calificaciones del supervisor sobre respuestas escritas y no resultados de los clientes.

## Qué saben, creen y hacen los estudiantes de psicología

La evidencia del lado del estudiantado es la parte más grande de la literatura y la menos específica de la disciplina.

Conocimiento y juicio: [[mental-health-literacy-students-llms-2026|Richter y colaboradores]] hicieron que 150 estudiantes de psicología clasificaran 30 afirmaciones sobre salud mental y las compararon con cuatro LLM en 80 ejecuciones cada uno; [[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed y colaboradores]] probaron si la [[ai-literacy|alfabetización en IA]] predice el juicio [[ethics|ético]] aplicado en 531 estudiantes de grado con seis viñetas.

Disposiciones: [[critical-genai-use-predictors|Hefter, Paaßen y Berthold]] encontraron que el uso crítico de IA generativa se predice por el conocimiento medido tanto por [[self-report-measures|autoinforme]] como por prueba objetiva. La orientación epistémica y los valores intelectuales explican el resto; [[hu-psychological-predictors-continued-chatgpt-use-2026|Hu]] encontró que el uso continuado está mediado por la [[trust|confianza]] y la [[self-efficacy|autoeficacia]] académica, con la [[anxiety-and-stress|ansiedad ante la IA]] debilitando el primer vínculo; [[hawkins-feedback-literacy-ai-essay-writing|Hawkins y colaboradores]] encontraron que la alfabetización en retroalimentación era el único predictor significativo de la nota del ensayo (β = 0,46) en una tarea simulada de escritura asistida por IA.

Uso: [[burke-ai-proliferation-college-students-replication-2026|Burke y colaboradores]] encuestaron a 991 estudiantes de grado de cinco universidades y encontraron un uso en la universidad del 81 %, con el estudio desplazando a la escritura como tarea más común, mientras que el 30,2 % del estudiantado que califica el uso de IA como trampa la usa de todos modos.

Cada uno de esos estudios trata de estudiantes que resultan ser estudiantes de psicología. Esa es la ventaja de la disciplina como sitio de investigación y su debilidad como literatura.

## La psicología que la investigación toma prestada

La investigación sobre IA en educación se apoya en un pequeño conjunto de teorías psicológicas construidas mucho antes que ella. Nombrarlas importa, porque cada una predice algo distinto sobre si una herramienta ayuda.

La [[cognitive-offloading|descarga cognitiva]] dice que una herramienta que elimina el esfuerzo elimina con él el aprendizaje. El [[productive-failure|fracaso productivo]] dice que el esfuerzo antes de la respuesta es donde ocurre la instrucción. El [[scaffolding|andamiaje]] dice que la ayuda tiene que programarse y retirarse, no simplemente ofrecerse. Un estudio puede citar las tres y aun así diseñar una herramienta que no satisface ninguna, y por eso la teoría pertenece a la sección de métodos y no a la introducción.

Tres más ponen en primer plano a la persona y al grupo. La [[mindset|mentalidad]] pregunta si la capacidad se trata como fija, la [[belonging|pertenencia]] pregunta si el estudiante cuenta como miembro, y la [[theory-of-planned-behavior|teoría de la conducta planificada]] pregunta si una intención declarada se convierte en acción. Cada una explica un fracaso distinto —quien se rinde, quien se retira, quien dice lo correcto y actúa de otro modo— y ninguna es una propiedad de la herramienta.

Los marcos que más se repiten aquí son los de la cognición individual: el [[self-regulated-learning|aprendizaje autorregulado]] y la [[metacognition|metacognición]], la autoeficacia, la [[self-determination-theory|teoría de la autodeterminación]] para la motivación, y la [[feedback|retroalimentación]] en su variante de [[feedback-literacy|alfabetización]]. Los estudios de la sección anterior son típicos del patrón: cada uno toma un constructo de esta familia, lo mide como mecanismo e informa en qué dirección corre la ruta. Akkurt es la excepción, y la más interesante: un diseño [[situated-learning|situado]] en el que una persona en formación ensaya una práctica en lugar de adquirir una proposición.

Dos límites merecen decirse. La teoría se importa normalmente como marco y rara vez se contrasta con una rival, que es la debilidad que documenta [[theory-development-aied|el desarrollo teórico en la educación con IA]]. Y la unidad individual de análisis está contestada: los relatos [[sociocultural-learning|socioculturales]] y de [[activity-theory-aied|teoría de la actividad]], junto con la [[distributed-cognition|cognición distribuida]], sitúan el aprendizaje en la sala y no en la cabeza, lo que cambia qué está haciendo un chatbot. [[learning-theories|Las teorías del aprendizaje]] contienen el mapa y la [[cognitive-psychology|psicología cognitiva]] la maquinaria que la mayoría de estos estudios presupone.

Cuando un artículo dice «andamiaje» o «pensamiento crítico», pregunte a qué versión teórica se refiere: la palabra hace un trabajo distinto en cada una.

## Implicaciones para el profesorado de psicología

- **Decida para qué sirve el título antes de decidir qué puede hacer la IA.** Una persona graduada en psicología necesita evaluar evidencia, diseñar un estudio e interpretar un estadístico. Si esos son los resultados, la pregunta evaluativa es qué tareas todavía pueden aportar evidencia de ellos.
- **Use el curso de estadística como caso de prueba.** Tiene la evidencia de intervención más sólida de la disciplina (R-Tutor) y la tentación más clara de usar la IA como calculadora en lugar de como tutora.
- **Audite los bancos de ítems generados en el nivel de Bloom, no en el de la fiabilidad.** El banco de Baudin era fiable y en su mayoría de recuerdo.
- **En la formación clínica, enseñe la herramienta y el límite a la vez.** Los perfiles de las personas en formación difieren, y la herramienta de recomendación de tratamientos plantea una pregunta de identidad profesional que ninguna formación en capacidades responde.
- **No generalice de las muestras de bancos de participantes a su propio curso.** Los hallazgos genéricos describen estudiantes; su curso es una decisión de diseño.

## Concepciones erróneas

- **«El estudiantado de psicología es representativo del estudiantado en general.»** Es accesible, no representativo, y los estudios que lo usan normalmente lo dicen.
- **«La IA en la educación en psicología trata principalmente de herramientas clínicas.»** La mayor parte de los estudios se refiere a la [[writing-education|escritura]], la retroalimentación y los hábitos de estudio; las herramientas clínicas son una línea pequeña, reciente y distinta.
- **«Los ítems generados fiables son ítems utilizables.»** La fiabilidad sin cobertura de resultados de orden superior produce una prueba bien medida de la cosa equivocada.
- **«Las personas en formación están a favor o en contra de la IA.»** La evidencia de clases latentes indica cuatro o más perfiles por dominio, que difieren según la herramienta.
