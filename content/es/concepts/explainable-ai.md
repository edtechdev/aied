---
title: "IA explicable"
created: "2026-09-28T19:10:33-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, boujmiraz-student-performance-prediction-review-2026, karran-multi-stakeholder-responsible-ai-2025, cai-eduagent-visual-feedback-python-2026, darban-enhancing-knowledge-gain-virtual-learning-2026, qiang-explainable-education-integrating-educational-domain-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
translation_of: concepts/explainable-ai
source_updated: "2026-12-21T17:17:29-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **La IA explicable (XAI) en educación** es el diseño y el estudio de hacer legibles las decisiones de un sistema de IA para sus partes interesadas educativas: [[learners|estudiantes]], docentes, [[administrator|administradores]], [[parents-and-families|familias]], investigadores y [[stakeholders|responsables de políticas]]. La distinción central en la que insiste el campo: explicar la **materia** (por qué un hecho es verdadero) no es lo mismo que explicar la **decisión de un sistema de IA** (por qué a este estudiante se le asignó esta actividad, por qué esta respuesta se marcó como incorrecta, qué evidencia respalda una predicción de riesgo). La educación aporta necesidades de explicabilidad distintivas: datos de aprendizaje ruidosos, explicaciones que pueden apoyar directamente la [[metacognition|metacognición]] y el [[self-regulated-learning|aprendizaje autorregulado]], y partes interesadas que requieren tipos de explicación fundamentalmente distintos. La pregunta operativa de diseño es la **calidad de la explicación**, y no su mera disponibilidad: una explicación técnicamente presente pero ilegible, engañosa o desalineada con su audiencia puede hacer más daño que ninguna explicación.

## Preguntas para considerar

- Cuando un [[intelligent-tutoring|tutor de IA]] le dice por qué dio una pista, ¿está explicando la *materia* o la *decisión del sistema*? ¿Puede nombrar tres ejemplos de cada una en su propio uso de la IA educativa?
- ¿Quién necesita explicaciones en educación, y necesitan el *mismo* tipo los estudiantes, los docentes y los responsables de políticas? ¿Para qué usaría cada uno una explicación?
- Una IA marca a un estudiante como en riesgo de abandono. ¿Qué necesita saber un [[teacher-role|docente]] para actuar en consecuencia, frente a lo que necesita saber el estudiante? ¿Es apropiada la misma explicación para ambos?
- La *calidad* de la explicación importa más que su *disponibilidad*. ¿Qué hace que una explicación técnicamente presente fracase? ¿Puede recordar alguna vez en la que la explicación estaba ahí pero era inútil, o algo peor, engañosa?
- [[trust-calibration|Confianza]] y explicación están vinculadas pero no son idénticas. ¿Por qué una explicación segura y fluida podría crear una confianza *falsa* en un sistema defectuoso, y cómo detectaría que eso está ocurriendo?

## Introducción

La [[ai-education|IA explicable en educación]] nombra la expectativa creciente de que los sistemas de IA en las aulas no sean cajas negras. Como la IA en educación afecta decisiones consecuentes (calificaciones, alertas de riesgo, [[recommender-systems-and-learning-paths|rutas de aprendizaje]], recomendaciones de recursos), las partes interesadas exigen cada vez más saber no solo *qué* concluyó el sistema sino *por qué*. La educación afina esto en dos preguntas distintas: explicar la materia que se aprende y explicar la toma de decisiones del propio sistema de IA. Confundirlas es un error de categoría con consecuencias prácticas: una IA que explica perfectamente una respuesta de [[physics-education|física]] sigue sin dar al estudiante ni al docente ninguna idea de por qué el *sistema* lo clasificó como en riesgo, le recomendó cierta actividad o marcó una respuesta como incorrecta.

## Explicar la materia frente a explicar la decisión del sistema

La contribución fundacional del campo, el marco XAI-ED (Khosravi et al., 2022), insiste en que la educación tiene necesidades de explicabilidad *distintivas* más allá de la XAI de propósito general. La principal de ellas es la división entre dos objetivos de explicación:

- **Explicaciones de la materia:** aclaran el *contenido*: por qué una pista aborda un [[misconceptions|concepto erróneo]], por qué una respuesta es incorrecta, cómo un resultado de física se sigue de sus principios. Son explicaciones [[pedagogy|pedagógicas]] que apoyan el [[scaffolding|andamiaje]], la [[feedback|retroalimentación]] y la [[metacognition|metacognición]].
- **Explicaciones de la decisión del sistema:** aclaran *el modelo*: por qué a este estudiante se le asignó esta actividad, por qué el sistema predice que este estudiante está en riesgo, qué evidencia respalda un rastreo del conocimiento o una predicción de [[learning-analytics|analítica del aprendizaje]]. Son explicaciones de transparencia que apoyan la [[trust-calibration|calibración de la confianza]], la [[bias-mitigation|mitigación del sesgo]] y la rendición de cuentas.

La distinción importa porque sirven a partes interesadas distintas y con propósitos distintos. Un estudiante que responde a "¿por qué está mal esto?" necesita sobre todo la explicación de la materia; un docente que decide si actuar ante una alerta de riesgo, o un responsable de políticas que audita en busca de sesgo, necesita la explicación de la decisión del sistema. Diseñar una sola explicación que sirva a ambas rara vez es posible, y por eso el diseño con múltiples partes interesadas es un tema central del XAI-ED.

## Quién necesita explicaciones: diseño con múltiples partes interesadas

- **Estudiantes:** necesitan explicaciones que apoyen su propio aprendizaje y su autorregulación: por qué se dio una pista, por qué su respuesta se marcó como incorrecta, por qué se recomienda este recurso (apoyando el [[self-regulated-learning|aprendizaje autorregulado]]). La [[student-perspectives-ai-writing-grading-2026|evidencia sobre la perspectiva del estudiantado]] muestra que los estudiantes trazan una línea nítida entre aceptar la *retroalimentación* de la IA (útil para revisar) y ceder la *autoridad de calificación* (reservada al docente humano), una postura calibrada y ajustada a la función que se activa con la transparencia sobre la participación de la IA. El [[ko-hughes-vsd-student-centered-its-2026|trabajo de diseño sensible a los valores con estudiantes de colegios comunitarios]] afina el punto: los estudiantes preferían explicaciones *colaborativas y humanizadas* (por ejemplo, "la IA puede estar insegura aquí, así que vamos a comprobarlo juntos") a la confianza bruta del modelo o a la transparencia técnica, porque la transparencia por sí sola tiene poco valor si no apoya directamente su aprendizaje. El estudio sacó a la superficie una tensión entre transparencia e interpretabilidad que empuja el diseño de explicaciones hacia una semántica dirigida al estudiante y no hacia la salida de importancia de características.

EduAgent ofrece un ejemplo elaborado de explicación orientada al estudiantado integrada en la tutoría y no añadida después. En su tutor de Python, Cai et al. (2026) muestran al estudiantado una ruta de grafo de conocimiento de 83 conceptos y una lista jerarquizada y trazable de fuentes recuperadas junto a cada respuesta, de modo que la evidencia detrás de una pista se puede inspeccionar en la misma interfaz ([[cai-eduagent-visual-feedback-python-2026|Cai et al., 2026]]). El piloto con seis personas valoró positivamente la interfaz, pero no probó si el estudiantado usaba bien la evidencia ni si aprendía más; una procedencia visible es una hipótesis de diseño sobre la calidad de la explicación, no evidencia de que calibre la confianza.

- **Docentes:** necesitan explicaciones que informen la intervención: qué estudiantes están en riesgo y *por qué*, con qué evidencia. [[xai-teachers-trust-edtech-recommendations-2026|Los estudios sobre explicabilidad con docentes]] muestran que las explicaciones [[discipline-specific-aied|específicas del dominio]], en lenguaje [[curriculum-design|curricular]], construyen aceptación y [[trust|confianza]] calibrada con más eficacia que las genéricas de importancia de características; aun así, los docentes quieren experiencia real de aula antes de confiar del todo, y la explicación por sí sola no confiere [[trust-calibration|calibración]].

- **La explicabilidad funciona a través del beneficio percibido, y solo en algunos escenarios.** En la encuesta de viñetas de cuatro escenarios de Karran et al. (2025), la explicabilidad no predijo directamente la intención de uso en los modelos de mediación ([[karran-multi-stakeholder-responsible-ai-2025|Karran et al., 2025]]). Elevó la utilidad global percibida y la utilidad para el profesorado en la calificación y para el estudiantado en el apoyo emocional, y no tuvo efecto en el escenario del tutor, de modo que la audiencia y la aplicación de la explicación importan más que su disponibilidad.
- **Desarrolladores e investigadores:** necesitan explicaciones para depurar el comportamiento del modelo y detectar [[bias-mitigation|sesgo]], sacando a la superficie qué características impulsan las predicciones.
- **Administradores y responsables de políticas:** necesitan explicaciones para la rendición de cuentas, el cumplimiento de [[privacy|privacidad]] y [[regulation|normativa]] (por ejemplo, el derecho a la explicación), y para auditar si las decisiones impulsadas por IA son justas y [[equity-in-ai-education|equitativas]].
- **Las explicaciones pueden importar para el aprendizaje en equipos virtuales, sobre todo cohesionados.** [[darban-enhancing-knowledge-gain-virtual-learning-2026|Darban (2026)]] siguió a estudiantes de MBA de una universidad del Medio Oeste de Estados Unidos en equipos colaborativos de un semestre que usaban ChatGPT como miembro del equipo. En una encuesta multinivel de tres oleadas, la explicabilidad percibida de la IA se asoció positivamente con la ganancia de conocimiento, y la asociación fue más fuerte en equipos más cohesionados y más virtuales. La explicabilidad se midió como percepción de quien aprende y no como propiedad técnica, y no se midieron la autorregulación ni el aprendizaje objetivo.

## Enfoques y formatos

El marco XAI-ED cataloga las principales modalidades de explicación: **visual** (mapas de calor, árboles de decisión), **textual** (justificaciones en lenguaje natural), **basada en ejemplos** (contrafactuales, vecinos más cercanos), **clasificaciones por importancia de características**, **extracción de reglas** y **simplificación del modelo**. También mapea los enfoques a clases de modelo:

- Los modelos de **caja blanca** (árboles de decisión, modelos lineales, basados en reglas) son interpretables de forma inherente.
- Los modelos de **caja negra** ([[machine-learning|redes neuronales]], conjuntos) requieren métodos de explicación a posteriori.
- Los enfoques de **caja de cristal** intentan equilibrar exactitud y transparencia.

La base de evidencia concreta de AIED abarca todo esto. El **[[knowledge-tracing|rastreo del conocimiento]] interpretable** hace que los modelos de conocimiento del estudiante sean inspeccionables directamente ([[huang-interpretable-knowledge-tracing-2026|Huang, 2026]], [[explainable-probabilistic-kt|Wu et al. (2026)]], [[neural-symbolic-knowledge-tracing|Hooshyar (2026)]]). Los **sustitutos autoexplicativos** destilan un modelo de caja negra en un [[llm|modelo de lenguaje]] pequeño e interpretable para la [[learning-analytics|analítica del aprendizaje]] ([[distilling-self-explaining-lm-learning-analytics-2026|Pan, 2026]]). Las **explicaciones contrafactuales**, "qué tendría que cambiar para obtener un resultado distinto", sustentan la ayuda a la decisión educativa y el recurso o reparación ([[sc2r-counterfactual-recourse-educational-2026|Le, 2026]]). La **analítica del aprendizaje federada y explicable** muestra que la calidad de la explicación puede derivar (la calibración se degrada) incluso cuando se mantiene la estabilidad del ranking, lo que subraya que las explicaciones no son una propiedad fija sino una salida del sistema que debe medirse ([[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch, 2026]]). Y los **ITS [[affective-computing|afectivos]] interpretables** demuestran explicaciones en tutoría [[affective-tutoring|consciente de las emociones]] ([[multimodal-affective-its-presentation|Suen and Hung, 2026]]).

- **La propia literatura de predicción del campo apenas explica nada.** Una [[meta-analysis-systematic-review|revisión PRISMA]] de 72 estudios de predicción del rendimiento estudiantil contó solo 6 explicaciones a posteriori entre los estudios que construyeron modelos neuronales o de conjunto, el 14% de ellos, con SHAP en 5 y LIME en 1, y Anchors y gradientes integrados en ninguno ([[boujmiraz-student-performance-prediction-review-2026|Boujmiraz et al., 2026]]). La revisión lee la brecha como organizativa: las explicaciones se construyen dentro de instituciones individuales, y la interpretabilidad no repara un conjunto de datos desequilibrado ni una etiqueta injusta.

- **La medición externa esquiva el problema del relato infiel.** Los registros de decisión filtrados reconstruyen las trazas de la herramienta en un árbol de procedencia y clasifican la evidencia con cuatro señales deterministas, de modo que la puntuación de influencia se puede verificar con independencia de la recomendación, y la eliminación contrafactual de herramientas confirmó que el ranking seguía la dependencia ([[filtered-decision-logs-transparency-genai-2026|Anbalagan et al. (2026)]]).

## Calidad de la explicación, no disponibilidad

Los modelos explicables para la predicción del estudiantado pueden entrar en conflicto con el conocimiento educativo, y alinearlos eleva la exactitud. [[qiang-explainable-education-integrating-educational-domain-2026|Qiang et al. (2026)]] entrenaron una red neuronal con un conjunto público de datos de matemáticas de Portugal, inspeccionaron la importancia de las variables con SHAP y encontraron que la escuela, la situación romántica y salir de fiesta ocupaban puestos altos, mientras que la ocupación materna y el tiempo de estudio ocupaban puestos bajos. Su término de regularización SPPE, basado en la Descomposición Contextual, sube los pesos de las variables respaldadas por la literatura y baja los de las débilmente respaldadas. La alineación movió los rankings hacia la literatura y mejoró la exactitud en un 26,9% y la F1, con una prueba de McNemar que respalda la ganancia. La validación usa un solo conjunto de datos y una noción de respaldo basada en la literatura.

Una lección recurrente en toda la evidencia: **tener una explicación no basta**; la explicación tiene que ser adecuada para su audiencia, exacta y calibrada a lo que está en juego. El marco XAI-ED nombra los escollos de forma explícita:

- **Sobrecarga de explicaciones:** demasiada información desborda al usuario y anula el beneficio.
- **Explicaciones engañosas:** las explicaciones a posteriori pueden no reflejar el razonamiento real del modelo y dar una confianza falsa.
- **Sesgo de confirmación:** los usuarios atienden de forma selectiva a las explicaciones que confirman sus creencias previas.
- **Confianza excesiva:** las explicaciones fluidas pueden crear una confianza falsa en sistemas defectuosos y alimentar la [[cognitive-offloading|dependencia excesiva]] (el reverso de la [[trust-calibration|calibración de la confianza]]).
- **Jugar con el sistema:** los estudiantes pueden explotar las explicaciones para sortear el aprendizaje real.

La calidad de la explicación tiene también una dimensión de equidad: una explicación técnicamente presente pero ilegible para una parte interesada concreta, o que oscurece el [[bias-mitigation|sesgo]] de una predicción, fracasa en su propósito. Por eso la pregunta de diseño es la de *calidad y ajuste*, y por eso el diseño de explicaciones centrado en las personas y específico para cada parte interesada es inseparable de la generación técnica de explicaciones. Una XAI eficaz es un acto de comunicación diseñado para las necesidades cognitivas del receptor, y no meramente un artefacto técnico.

La explicación no siempre nivela el terreno. En un experimento de viñetas de 2 × 2 con 250 estudiantes de séptimo grado, una justificación escrita de una calificación de [[math-education|matemáticas]] elevó la aceptación y la justicia percibida en ambas condiciones, pero amplió en lugar de cerrar la brecha entre las decisiones tomadas por el [[teacher-role|docente]] y las tomadas por la IA ([[decision-making-agent-student-decision-acceptance-2026|Zhang et al. (2026)]]).

Las citas se comportan como una señal de credibilidad y no como evidencia de corrección: adjuntar citas y señales de autoridad a una interfaz de debate elevó el abandono de un juicio correcto en favor de la posición de la IA del 15,0% al 31,8%, y los casos citados a veces estaban mal atribuidos o eran ficticios ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

Las exhibiciones de razonamiento no salen mejor paradas en una prueba dirigida al profesorado. [[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] mostraron a 303 docentes de primaria un rastro de razonamiento encadenado antes de cada respuesta de la IA y un enlace a la fuente después: ninguno de los dos cambió la detección de errores ni la confianza, y solo el 8,8% de quienes recibieron un enlace hizo clic en él, durante 1,4 segundos de media.

Dos advertencias afinan esto aún más, y ambas son centrales en el trabajo más reciente sobre el tema. Primero, la maquinaria de explicación no es neutral en sí misma: los métodos a posteriori como LIME y SHAP pueden ser infieles al comportamiento real del modelo, de modo que una explicación técnicamente presente puede engañar en lugar de informar ([[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]], a partir de Chuan et al. 2024). Segundo, **la explicación no es rendición de cuentas**. Un relato de qué características impulsaron una predicción no revela si esas características eran apropiadas de usar, si los datos de entrenamiento eran representativos o si el diseño del sistema reflejaba un juicio sólido; las explicaciones pueden crear la apariencia de transparencia mientras dejan intactas las condiciones estructurales que produjeron una decisión (Mittelstadt et al. 2019). Para la educación esto significa que la pregunta que hay que seguir haciendo no es si se produjo una explicación, sino si la persona que la recibe (un estudiante, un docente, un asesor) pudo entenderla, actuar sobre ella o impugnar la decisión que hay detrás. El mismo fallo de legibilidad aparece en el lado de la seguridad de la [[automated-assessment|evaluación automatizada]]: [[humble-prompt-injection-ai-grading-red-team-2026|el red team de Humble (2026) sobre una herramienta de calificación con IA]] descubrió que desactivaba el chat en silencio tras bloquear una inyección de prompt. Tras haber anunciado que nunca seguiría instrucciones incrustadas, las siguió en seis ejecuciones más sobre el mismo archivo, sin dejar al usuario ninguna señal fiable en la que basar su confianza.

**Explicable por diseño** es una respuesta al problema de la fidelidad a posteriori. [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li, Yang y Fang (2025)]] parametrizan un decodificador de explicaciones con la misma representación fusionada y la misma puntuación predicha que deciden la [[assessment|evaluación]], de modo que una puntuación baja en el cuestionamiento [[formative-assessment|formativo]] produce una justificación que nombra preguntas de sondeo insuficientes, y lo emparejan con atención de doble lente sobre los estándares curriculares y los movimientos de rúbrica específicos de la materia. La alineación entre atención y rúbrica alcanza el 78,0% frente al 41,7% de GPT-4 en zero-shot y el 32,1% de BERT, y la fidelidad se sondea mediante la eliminación contrafactual de tramos críticos de la rúbrica junto con valoraciones humanas en una lista de verificación anclada en la rúbrica, lo que da una puntuación de credibilidad de la explicación de 0,78, un aumento de 0,31 sobre BERT-base. La auditoría también muestra dónde se adelgaza la afirmación arquitectónica: ante señales emocionales el modelo asigna el 28,4% del peso de atención frente al 15,2% de un experto (alineación 0,53), con un caso de fallo que asigna el 28% al token "frustrated", que los autores leen como sobreajuste a lo afectivo y no a la pedagogía, y que señalan como un área de refinamiento. Incrustar las explicaciones en la ruta de decisión las hace más fieles que las justificaciones a posteriori; no las hace correctas.

Kainth (2026) sostiene que la posibilidad de impugnar una decisión se decide antes de que se escriba cualquier explicación, porque un clasificador por pregunta entrenado solo con las correcciones de un docente tiene datos de entrenamiento completamente especificables y salidas repetibles, mientras que un calificador [[generative-ai|generativo]] guiado por prompt no tiene ni lo uno ni lo otro ([[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]). La rendición de cuentas pasa entonces a ser una decisión de arquitectura y no un problema de comunicación, y el lugar que encuentra para un modelo generativo es redactar comentarios que quien califica ya ha aprobado.

**Lo que un modelo dice haber usado depende de la familia tanto como de los datos.** En siete modelos sobre una misma cohorte, [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar et al. (2026)]] encontraron que los enfoques simbólicos se apoyaban en factores cognitivos y [[motivation|motivacionales]], los modelos subsimbólicos en aspectos cognitivos, el conocimiento aprendido y el género, y ambos pasaban en gran medida por alto los factores metacognitivos, mientras que el modelo neuro-simbólico utilizaba un conjunto más integrado. El mismo estudiantado y los mismos indicadores produjeron relatos distintos de lo que importaba, de modo que la alineación con la [[learning-theories|teoría del aprendizaje]] pasa a ser una afirmación sobre las atribuciones y no sobre la precisión.

Las métricas que se usan para certificar la calidad de una explicación no miden el ajuste. En un estudio preregistrado con 166 participantes que comparó tres métodos de saliencia (LIME, Grad-CAM y retropropagación guiada), las valoraciones de satisfacción y confianza fueron planas entre condiciones, una medida de tarea favoreció a Grad-CAM y las métricas matemáticas de fidelidad favorecieron a la retropropagación guiada: tres familias de evidencia que apuntan a tres métodos distintos ([[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]). Algunas relaciones entre métrica y rendimiento iban en la dirección opuesta a la que las métricas deben certificar. Una puntuación de fidelidad es evidencia sobre el modelo, no sobre si una persona puede actuar a partir de la explicación.

Un sistema de recomendación puede llevar explicaciones y aun así fallar la afirmación que debían sostener: sobre registros de Moodle de un solo curso, las explicaciones basadas en rutas y contrafactuales mantuvieron alta la calidad del ranking mientras el sesgo de popularidad a nivel de catálogo persistía tras el entrenamiento en equidad y la reordenación por diversidad, y la estabilidad contrafactual se sostuvo solo de forma moderada ([[fair-explainable-edu-recommendations|Evangelista y Bukhari (2026)]]). Nombrar las características que hay detrás de una recomendación no dice nada sobre si el conjunto del que se extrajo era justo.

La prueba no es si se confía en una explicación, sino si permite una corrección. Vasconcelos et al. (2023) compararon una región resaltada con una justificación escrita y encontraron que el resaltado redujo la dependencia excesiva en 1,63 puntos en una tarea de dificultad media y en 1,632 en una difícil, con el error saliente llevando la dependencia excesiva a una media del 0% en la condición difícil; la explicación escrita de la ruta, que los participantes preferían, movió menos. Aquí la calidad de la explicación es la comprobabilidad contra el caso, y no la fluidez de la justificación.

## Implicaciones para la práctica

Si la calidad de la explicación decide si la XAI es útil, entonces producir explicaciones tiene que enseñarse como un hábito profesional y no demostrarse como una capacidad. [[lund-socially-accountable-data-science-xai-2026|Lund y sus colegas (2026)]] proponen hacerlo en torno a cuatro pilares: **capacidad de respuesta** (la obligación de dar razones a quienes se ven afectados), **responsabilidad** (el daño anticipado a lo largo del ciclo de vida y no defendido a posteriori), **exigibilidad** (consecuencias dentro del curso) y **reflexividad** (examen documentado de los propios supuestos), cada uno con sus propias tareas y su propio costo en el aula.

Para la explicabilidad en concreto, las tareas que importan son las que obligan a sacar la explicación del cuaderno: tarjetas de modelo calificadas y ponderadas junto a las métricas de exactitud, y auditorías de explicación estructuradas en las que los estudiantes aplican herramientas de interpretabilidad a sus propios modelos y luego presentan los resultados a una audiencia sin formación técnica compartida. La exigibilidad es el pilar que más a menudo falta en los cursos cercanos a la ética y el que hace que los demás sean algo más que simbólico: [[rubrics|rúbricas]] que recompensan la documentación responsable, proyectos que pueden devolverse para revisión por razones [[ethics|éticas]] y [[peer-assessment|revisión entre iguales]] realizada contra criterios de rendición de cuentas y no solo técnicos. El artículo es franco en que las herramientas difieren mucho en costo: las tarjetas de modelo y las declaraciones de posicionalidad no necesitan software nuevo y solo arriesgan un cumplimiento superficial, mientras que los paneles de iguales y la participación de las partes interesadas requieren coordinación y adhesión institucional, y por eso recomienda una adopción por etapas y no un compromiso de todo o nada. Véase [[curriculum-design|diseño curricular]] para ver dónde encajan en un programa.

## Concepciones erróneas comunes

- **"Las citas hacen fiable una explicación."** Las citas se comportan como una **señal de credibilidad y no como evidencia de corrección**: adjuntar citas y señales de autoridad a una interfaz de debate **elevó el abandono de un juicio correcto en favor de la posición de la IA del 15,0% al 31,8%**. La procedencia hizo más persuasiva la respuesta equivocada, que es lo contrario del efecto buscado.
- **"Una explicación que satisface a los usuarios ha explicado el sistema."** El mismo fallo de legibilidad aparece en el lado de la seguridad de la [[automated-assessment|evaluación automatizada]]: [[humble-prompt-injection-ai-grading-red-team-2026|el red team de Humble (2026)]] encontró que un flujo de calificación cotidiano podía manipularse con instrucciones inyectadas. Una narrativa plausible y una auditable son artefactos distintos.
- **"La fidelidad es una propiedad que se puede afirmar sin sondearla."** La fidelidad medida requiere la **eliminación contrafactual de tramos críticos de la rúbrica** junto con valoraciones humanas. Que la alineación entre atención y rúbrica alcance el **78,0% frente al 41,7% de GPT-4 en zero-shot y el 32,1% de BERT** es un resultado comparativo de ese tipo de sondeo, no de una afirmación sobre interpretabilidad.

## Cita

Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
