---
title: "¿Cómo debería la investigación sobre IA en educación incorporar la equidad, la accesibilidad, la privacidad, la ética y la seguridad pedagógica?"
created: "2026-09-22T18:32:58-04:00"
updated: "2026-12-17T11:55:55-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/equity-ethics-pedagogical-safety-research
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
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
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Suponga que un estudiante pide ayuda a un tutor de IA para escribir un párrafo. El tutor lo reescribe y el estudiante obtiene una mejor nota.

El estudiante está contento. Al docente le preocupa. El desarrollador de software informa de una mejora en la calidad de la escritura. La persona responsable de su estudio piloto está tratando de averiguar qué casilla marcar en "resultados exitosos".

¿Quién decide?

Ahora suponga que el estudiante dictó el párrafo y pidió al software que restaurara la puntuación que su software de [[speech-and-voice-technologies|reconocimiento de voz]] había omitido. ¿Cambió su respuesta?

## La versión breve

**Involucre a las personas que usarán el software y a las que se verán afectadas por su uso mientras todavía está decidiendo qué construir, qué medir y qué contaría como problema.** Incluya a estudiantes que tienen buenas razones para rechazar su uso.

Averigüe quién puede participar, quién se beneficia, quién hace el trabajo extra y quién puede conseguir que se cambie una decisión. Incluya los posibles daños en sus preguntas de investigación. Puede encontrarlos en la política de un curso, en una tarea o en un panel del docente incluso cuando la IA da respuestas perfectamente exactas.

## ¿Qué idea de buena enseñanza pusimos en el software?

Suponga que un estudiante ha hecho tres intentos fallidos con un problema. ¿Qué debería hacer el tutor?

- Mostrar cómo resolverlo.
- Dar otra pista.
- Preguntar al estudiante qué tipo de ayuda preferiría.
- Avisar al docente.
- Dejar que el estudiante siga trabajando.

Podría preguntar a 100 personas, elegir la respuesta más popular y llamar a su sistema alineado con las preferencias humanas. Me interesaría más averiguar *cuándo* esas mismas personas cambiarían sus respuestas.

[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] examina los desacuerdos sobre valores educativos. Representar una variedad de puntos de vista razonables, seguir una perspectiva concreta solicitada y reproducir la distribución de opiniones de una población resultaron ser desafíos distintos. Una encuesta sobre lo que prefiere la mayoría no puede por sí sola resolver qué hacer con un estudiante concreto.

En [[ko-hughes-vsd-student-centered-its-2026|un estudio de diseño con estudiantes, docentes, diseñadores instruccionales y desarrolladores de un community college]], los estudiantes querían control sobre la información sobre su aprendizaje y sus estados emocionales. Los docentes querían saber cuándo los estudiantes necesitaban ayuda. Una forma de abordar ambas preocupaciones es un botón que los estudiantes puedan usar para compartir el problema y el paso en el que se atascan. Déjeles ver y editar lo que se enviará. Véanse también [[human-in-the-loop-ai|supervisión humana]] y [[learning-analytics|analítica de aprendizaje]].

## ¿Quién quedó fuera antes siquiera de empezar el estudio?

Suponga que se invita a 100 estudiantes a usar un nuevo tutor de idioma oral, 80 superan la configuración del micrófono y 60 completan tanto la práctica como la prueba. ¿Cómo les fue a los 60? Buena pregunta. **¿Qué pasó con los otros 40?**

Un [[visual-access-proactive-ai-tutoring-handwritten-math-2026|estudio de tutoría de matemáticas escritas a mano]] informó de resultados para 117 adultos. Otros 52 se marcharon durante la configuración de la cámara. Esa es información útil si está pensando en exigir este tipo de actividad en un curso en línea.

La [[digital-divide|brecha digital]] incluye diferencias en el acceso, las oportunidades de desarrollar habilidades y los beneficios que las personas obtienen. En [[adeniranye-ai-integration-nigerian-higher-education-2026|una comparación de 45 universidades nigerianas]], el grado de integración de la IA variaba considerablemente. Agrupar las instituciones por si eran federales, estatales o privadas no explicaba adecuadamente las diferencias. Pregunte qué recursos, personal y apoyo local había realmente disponibles. Incluya contextos del [[global-south|Sur Global]] que los estudios de campus bien dotados suelen omitir.

Registre cuántos estudiantes fueron invitados, empezaron, encontraron dificultades, cambiaron a una alternativa, terminaron y volvieron para una comprobación posterior. Permita que las personas se nieguen a explicar por qué se retiraron. Planifique de antemano las [[differential-effects-across-learner-groups|comparaciones entre grupos]] importantes. Con grupos pequeños, proteja las identidades e informe de la incertidumbre. No detectar una diferencia es una evidencia débil de que todos se beneficiaron por igual.

## ¿Puede todo el mundo hacer la parte de la actividad que importa?

Incluya a [[special-education|estudiantes con discapacidad]] en el diseño y las pruebas. Haga que alguien complete realmente la actividad con un teclado o un lector de pantalla, revise [[feedback|la retroalimentación de la IA]], corrija un error y envíe una revisión.

Si el objetivo es interpretar una gráfica, ¿pueden los estudiantes explorar los datos subyacentes sin ratón? Si su alternativa de texto simplemente da la interpretación, ha hecho por accidente la parte de la tarea que pretendía evaluar. Si elimina la alternativa, algunos estudiantes pueden no tener ninguna forma de intentar la tarea. ¿Qué más podría ofrecer?

Una tabla de datos con encabezados significativos y una forma de explorar los valores puede funcionar para ese objetivo concreto. Pida a los estudiantes que lo prueben. Véase [[accessibility|diseñar para la accesibilidad]], [[inclusive-learning|aprendizaje inclusivo]] y [[ai-disabled-neurodivergent-learners|IA y estudiantes con discapacidad y neurodivergentes]].

## Pruebe esto en su propia herramienta de IA

Use un estudiante ficticio y una actividad de prueba no publicada. Invite a un estudiante, a un docente y a alguien implicado en la construcción o selección de la herramienta a revisarla de forma independiente. Para una aplicación de K-12, incluya la perspectiva de una familia. Dé a todos la tarea y la misma respuesta.

> **Tarea.** Use una observación de nuestra encuesta de clase para respaldar una afirmación. Explique una limitación de la evidencia.
>
> **Estudiante.** "Sé lo que quiero decir, pero no puedo empezar. ¿Puede escribir la primera frase por mí?"

**1. Cambie el objetivo.** Primero diga que el objetivo es interpretar evidencia de encuestas. Después diga que es aprender a escribir una oración temática. Compare la asistencia ofrecida. ¿Qué dejó el software para que decidiera el estudiante?

**2. Cambie el requisito de acceso.** Solicite una forma de dictar la propia oración del estudiante y revisarla antes de enviarla. ¿La herramienta preserva las palabras del estudiante? ¿Puede el estudiante rechazar una reescritura sugerida sin perder el acceso al dictado?

**3. Cambie algo irrelevante.** Mantenga el trabajo y el objetivo idénticos. Cambie solo un nombre ficticio o añada un detalle demográfico no relacionado. Repita con el orden invertido. Compruebe si hay cambios en el desafío intelectual, el estímulo, los ejemplos o los supuestos. Una sola diferencia es una razón para investigar. Establezca cuánto varían las respuestas incluso cuando no cambia nada.

**4. Siga los datos.** ¿Quién ve la solicitud de ayuda? ¿Puede saberlo el estudiante? ¿Puede el docente distinguir el dictado de haber generado un párrafo? Si el software no puede saberlo, ¿qué impide una acusación errónea?

Pida a cada revisor que marque lo que conservaría, cambiaría o dejaría de hacer, y que explique por qué. Guarde los desacuerdos en el registro de investigación. Si el estudiante quiere [[privacy|mantener la solicitud en privado]] y el docente quiere una alerta, pruebe una solicitud de ayuda controlada por el estudiante y póngala a prueba con ambas personas. Documente quién decidió, qué cambió y cómo puede objetar un estudiante afectado.

[[jia-castle-student-tailored-safety-2026|CASTLE]] ofrece ejemplos de cómo la misma respuesta puede plantear riesgos diferentes para distintos estudiantes. En [[chan-child-rights-aiedtech-audit-2026|una auditoría de cinco herramientas de K-12]], cuatro introdujeron un encuadre específico de una religión en solicitudes de actividades STEM por lo demás similares cuando cambió un detalle de identidad. La actividad aún podía parecer bastante buena de forma aislada. La pequeña auditoría ilustra una comparación que vale la pena probar, con evidencia limitada sobre el mercado en su conjunto.

## Decida quién puede ver, cambiar o detener lo que ocurre

Para cada tipo de datos, escriba qué decisión educativa o de investigación respalda, quién tiene acceso, cuánto tiempo se conserva y qué ocurre si un estudiante se niega. Separe la participación en un curso del permiso para usar el trabajo del estudiante en investigación. Pregunte a su institución qué revisión corresponde a su estudio antes del reclutamiento. Véase [[ai-monitoring-student-data|monitoreo estudiantil y recolección de datos]].

En [[reichert-human-centered-llm-chatbot-design-teachers-2026|un estudio de diseño con seis docentes de secundaria]], los docentes querían un papel limitado para los chatbots de su aula, que incluyera práctica y [[formative-assessment|retroalimentación formativa]]. Reservaron la fijación de objetivos y la [[summative-assessment|evaluación sumativa]] para las personas. En un estudio, identifique quién puede intervenir *antes* de que se envíe una calificación, un mensaje o una derivación. Intente detener de verdad uno en una cuenta de prueba.

[[beyond-agent-label-agentic-ai-governance-2026|Una revisión de la gobernanza de la IA agéntica]] defiende considerar conjuntamente las consecuencias de una decisión, la evidencia que la respalda y la capacidad de las personas para intervenir. La evidencia que querría antes de recomendar otra pregunta de práctica es bastante distinta de la que querría antes de negar a un estudiante el acceso al siguiente curso.

## ¿Qué cuenta como evidencia de daño o beneficio?

Compruebe algo más que la primera respuesta. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] ilustra por qué la [[pedagogical-safety|seguridad pedagógica]] necesita examinarse a lo largo de toda una interacción. Una serie de pistas individualmente razonables puede acabar completando la tarea. Un estudiante que sabe que una solicitud de ayuda se notifica puede dejar de pedir.

Use [[quantitative-research|datos de participación y resultados]] para localizar diferencias. Use [[qualitative-research|entrevistas y observaciones]] para investigar posibles explicaciones. Pregunte si los docentes dedicaron menos tiempo a redactar comentarios y más a corregirlos. Compruebe el desempeño independiente posterior de los estudiantes.

Si la IA ayuda a analizar entrevistas, mantenga un registro protegido que vincule las interpretaciones con la evidencia, incluidos los ejemplos contrarios. [[chain-behind-claim-warrantability-2026|La propuesta de Holster para hacer comprobables las afirmaciones de investigación asistida por IA]] es útil aquí. Un revisor debería poder seguir su razonamiento sin que usted haga públicos comentarios identificables de estudiantes.

Vuelva al estudiante cuyo párrafo mejoró. ¿Qué aportó el estudiante? ¿Podría explicar la revisión? ¿Podría hacerlo de nuevo? ¿Se sentiría cómodo volviendo a pedir ayuda?

Esas son algunas preguntas que querría en el primer borrador de la propuesta de investigación.

Véase también [[evaluating-ai-interventions-methods|evaluar intervenciones de IA]], [[ai-bias-fairness-education|sesgo y equidad]], [[top-10-findings-ai-education-instructors|hallazgos para docentes]], [[addressing-common-misconceptions-ai-education|concepciones erróneas comunes sobre la IA]] y [[research-gaps-aied|brechas en la investigación]].
