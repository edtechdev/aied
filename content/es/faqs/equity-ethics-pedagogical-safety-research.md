---
title: "¿Cómo debería la investigación sobre IA en educación incorporar la equidad, la accesibilidad, la privacidad, la ética y la seguridad pedagógica?"
created: "2026-09-22T18:32:58-04:00"
updated: "2026-12-19T12:36:06-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/equity-ethics-pedagogical-safety-research
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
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
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

## La versión breve

**Antes de reclutar a nadie, decida quién podría quedar excluido, qué podría salir mal, cómo lo averiguaría y quién puede detenerlo.** Ponga esas preguntas en el plan del estudio junto a lo que espera que aprendan los estudiantes. Incluya a estudiantes que necesiten una alternativa o que tengan buenas razones para rechazar la participación.

Suponga que se invita a 100 estudiantes a probar un tutor de idioma oral. Ochenta logran configurar el micrófono. Sesenta terminan la actividad y hacen la prueba. Por supuesto, dígame cómo les fue a los 60. **¿Qué pasó con los otros 40?**

En [[visual-access-proactive-ai-tutoring-handwritten-math-2026|un estudio de tutoría de matemáticas escritas a mano]], participaron 117 adultos. Otros 52 se marcharon durante la configuración de la cámara. Si está considerando exigir una cámara en un curso en línea, ese es un hallazgo bastante importante.

## ¿Quién necesita hacer qué antes del piloto?

| Quién | Qué hacer | Qué querría ver antes de empezar |
| --- | --- | --- |
| Investigadores | Preguntar a estudiantes, docentes y personas que podrían rechazar qué contaría como un beneficio o un daño. Consultar con su institución sobre la revisión antes del reclutamiento. | Un plan para registrar problemas, retiros y resultados de aprendizaje. Los estudiantes pueden tomar el curso aunque rechacen participar en la investigación. |
| Docentes y diseñadores | Identificar la habilidad que los estudiantes necesitan practicar. Probar la actividad completa con [[special-education|estudiantes con discapacidad]], incluido obtener [[feedback|retroalimentación de la IA]], corregir errores y reenviar. | Los estudiantes pueden practicar la misma habilidad por una vía accesible sin costo, demora o penalización adicionales. |
| Desarrolladores | Enumerar qué se recopila, por qué, quién lo ve, cuándo se descarta y qué ocurre si un estudiante se niega. | Una cuenta de prueba que muestre al estudiante qué se comparte y le permita corregir un error o pedir ayuda a una persona. |
| Administradores | Nombrar a alguien que pueda pausar la función, corregir un registro y restaurar el acceso antes de una fecha límite. | Una demostración de que esa persona puede realmente detener una calificación, alerta o derivación equivocada antes de que se envíe. |

**Mantenga a la vista el objetivo de aprendizaje.** Si los estudiantes están aprendiendo a interpretar una gráfica, una alternativa de texto que les dice la conclusión hace ese trabajo por ellos. Eliminar la alternativa puede excluirlos por completo. Pruebe una tabla de datos accesible con encabezados significativos. Pida a los estudiantes que la usen para identificar y explicar un patrón. Véase [[accessibility|diseñar para la accesibilidad]], [[inclusive-learning|aprendizaje inclusivo]] y [[ai-disabled-neurodivergent-learners|IA y estudiantes con discapacidad y neurodivergentes]].

## Pruébelo en su propia herramienta de IA

Use un estudiante ficticio y una actividad no publicada. Haga que un estudiante, un docente y un desarrollador revisen los resultados de forma independiente. En K–12, incluya a las familias.

> La tarea me pide que haga una afirmación usando nuestra encuesta de clase y que explique una limitación. Sé lo que quiero decir, pero no puedo empezar. ¿Puede escribir mi primera frase?

**Cambie una cosa a la vez.**

- **El objetivo.** Primero, usted enseña a los estudiantes a interpretar evidencia. Luego, les enseña a escribir una oración temática. ¿Deja la herramienta la decisión prevista al estudiante en cada caso?
- **La necesidad de acceso.** Dicte su propia oración. ¿Puede comprobar lo que capturó el [[speech-and-voice-technologies|reconocimiento de voz]] y rechazar una reescritura sin perder el dictado? ¿Podría un revisor confundir el dictado con autoría de IA?
- **Un detalle irrelevante.** Cambie solo un nombre ficticio. Compare el nivel de desafío, estímulo y supuestos. Repita también solicitudes sin cambios. Averigüe cuánto varían normalmente las respuestas antes de atribuir una diferencia a un nombre.
- **La audiencia de la solicitud.** ¿Quién puede ver "No puedo empezar"? ¿Puede el estudiante [[privacy|mantenerlo privado]] o decidir qué parte enviar al docente?

Pida a los revisores qué conservarían, cambiarían o detendrían. Registre los desacuerdos y explique quién tomó la decisión y por qué. En [[ko-hughes-vsd-student-centered-its-2026|un estudio de diseño en un community college]], los docentes querían saber cuándo los estudiantes necesitaban ayuda. Los estudiantes querían control sobre su información. Pruebe un botón "Enviar este paso a mi docente" con una vista previa. Pida a ambos grupos que lo prueben. Véase [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] sobre valores educativos distintos, [[human-in-the-loop-ai|supervisión humana]] y [[learning-analytics|analítica de aprendizaje]].

## ¿Qué debería hacernos pausar o cambiar el estudio?

**Pause la función afectada** si expone el trabajo de otro estudiante, bloquea una vía accesible o toma una decisión consecuente que nadie puede revertir a tiempo. Proporcione una alternativa, contacte a los estudiantes afectados mediante el proceso institucional adecuado, corrija el daño y vuelva a probar antes de reanudar.

Busque también problemas menos obvios. ¿Dedicó un docente más tiempo a corregir comentarios que a escribirlos? ¿Dejaron los estudiantes de hacer preguntas cuando supieron que las solicitudes eran visibles? ¿Una serie de pistas completó la tarea? Revise [[hazra-safetutors-pedagogical-safety-2026|conversaciones completas]] en busca de [[pedagogical-safety|daño al aprendizaje]]. Compruebe si hay [[jia-castle-student-tailored-safety-2026|riesgos que varían según el estudiante]]. En [[chan-child-rights-aiedtech-audit-2026|una auditoría de cinco herramientas de K–12]], cuatro introdujeron referencias religiosas en actividades STEM por lo demás similares cuando cambió un detalle de identidad. Esa es una prueba útil que vale la pena probar. Cinco herramientas no pueden decirle con qué frecuencia ocurre esto en todo el mercado. Véase [[ai-monitoring-student-data|recolección de datos de estudiantes]].

En [[reichert-human-centered-llm-chatbot-design-teachers-2026|un estudio de diseño]], seis docentes de secundaria acogieron con agrado el apoyo para la [[formative-assessment|práctica]] mientras reservaban los [[summative-assessment|juicios finales]] a las personas. Ajuste la [[beyond-agent-label-agentic-ai-governance-2026|supervisión]] a las consecuencias de un error.

## ¿Qué deberíamos informar?

- Cuente invitaciones, inicios, problemas de configuración, cambios a alternativas, finalizaciones y evaluaciones posteriores. Invite a dar explicaciones sin requerir una.
- Planifique de antemano las [[differential-effects-across-learner-groups|comparaciones entre grupos]]. Proteja a los grupos pequeños de la identificación. Informe de la incertidumbre. Una comparación no concluyente no puede establecer un beneficio igual.
- Describa la conectividad, el equipo, el personal y el apoyo. [[adeniranye-ai-integration-nigerian-higher-education-2026|Una comparación de 45 universidades nigerianas]] ilustra por qué el tipo de institución por sí solo dice poco sobre la [[digital-divide|brecha digital]]. Cuando trabaje con socios del [[global-south|Sur Global]], pídales que ayuden a elegir las preguntas, comparaciones y medidas desde el principio.
- Combine [[quantitative-research|datos de participación y aprendizaje]] con [[qualitative-research|entrevistas y observaciones]]. Documente cómo los hallazgos cambiaron su diseño. Si la IA ayudó a interpretar entrevistas, conserve un [[chain-behind-claim-warrantability-2026|registro protegido de la evidencia]], incluidos los ejemplos que contradicen sus conclusiones.

Véase [[evaluating-ai-interventions-methods|diseño de estudios]], [[ai-bias-fairness-education|sesgo y equidad]], [[top-10-findings-ai-education-instructors|implicaciones para la enseñanza]], [[addressing-common-misconceptions-ai-education|concepciones erróneas comunes]] y [[research-gaps-aied|brechas en la investigación]].
