---
title: "¿Cuáles son las principales conclusiones de la investigación sobre IA en educación y qué deberíamos hacer de otra manera?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-19T12:36:06-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
source_updated: "2026-12-18T09:45:11-05:00"
translation_of: faqs/takeaways
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

## Si solo tiene un minuto

Probablemente la conclusión más importante de [[ai-education|la investigación sobre IA en educación]] sea que **la IA puede ayudarle a desempeñarse mejor en una tarea mientras lo vuelve menos capaz de hacer un trabajo similar por su cuenta.**

También puede ayudarle a aprender a hacer cosas que antes no podía hacer.

Por ejemplo, suponga que dio a casi 1.000 estudiantes de [[secondary-education|secundaria]] algunos problemas de matemáticas para practicar. Algunos estudiantes podían usar sus libros de texto y sus apuntes, otros podían usar además un [[conversational-ai|chatbot]] de IA de propósito general, y un tercer grupo tenía acceso a un [[intelligent-tutoring|tutor de IA]] diseñado con la ayuda de sus docentes.

**¿Qué grupo esperaría que tuviera el mejor desempeño en un examen posterior en el que ningún estudiante pudiera usar IA?**

Esto es lo que encontraron [[generative-ai-guardrails-harm-learning|Bastani y sus colegas (2025)]].

| Estudiantes que usaron… | Desempeño en los problemas de práctica | Desempeño en un examen posterior sin IA |
| --- | --- | --- |
| Ninguna IA | Grupo de comparación | Grupo de comparación |
| Un chatbot de IA de propósito general | 48% más alto | 17% más bajo |
| Un tutor de IA diseñado para apoyar el aprendizaje | 127% más alto | Sin diferencia significativa |

Ambas herramientas de IA usaban el mismo modelo subyacente (GPT-4). Los docentes ayudaron a diseñar una de ellas para dar pistas, anticipar errores comunes y guiar al estudiantado a través de los problemas. La otra era similar a lo que el estudiantado podría encontrar al usar un chatbot de propósito general. Los porcentajes son diferencias relativas respecto del grupo que practicó sin IA.

Dicho sea de paso, observe que incluso los estudiantes que tuvieron un desempeño **127% mejor** en sus problemas de práctica no obtuvieron un desempeño significativamente mejor en el examen.

En otro [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|experimento con estudiantes universitarios de física]], sin embargo, el estudiantado que usó un tutor de IA diseñado especialmente experimentó más del doble de la [[learning-gains|ganancia de aprendizaje]] mediana de los estudiantes que participaron en un aula de [[active-learning|aprendizaje activo]], en menos tiempo. Esto correspondió a dos lecciones concretas, con el aprendizaje medido poco después.

Entonces, ¿la IA ayuda o perjudica el aprendizaje?

Bueno, ¿que alguien le ayude con la tarea mejora o perjudica su aprendizaje?

Probablemente depende bastante de lo que usted y esa otra persona estén haciendo.

Si tuviera que reducir las implicaciones de miles de artículos de investigación a unas pocas recomendaciones, serían las siguientes.

- **Preste atención a lo que la persona que usa IA está aprendiendo a hacer.** Completar con éxito una actividad educativa y aprender de esa actividad son dos cosas distintas.
- **Use la IA para crear oportunidades adicionales de practicar, recibir [[feedback|retroalimentación]], explorar ideas y aplicar lo que está aprendiendo.** Tenga especial cuidado con usarla para eliminar esas oportunidades.
- **No suponga que reconocerá cuándo la IA se equivoca ni cuándo está volviéndose demasiado dependiente de ella.** No somos especialmente buenos en ninguna de las dos cosas (véase [[automation-bias|sesgo de automatización]] y [[metacognition|metacognición]]).
- **Reconsidere algunas de nuestras prácticas educativas actuales.** La IA está dejando al descubierto problemas en la forma en que tradicionalmente hemos enseñado, evaluado, motivado y apoyado al estudiantado.
- **Aprenda más sobre cómo aprenden las personas.** Entender el aprendizaje, la motivación, el comportamiento humano y la enseñanza eficaz probablemente le servirá por más tiempo que saber usar cualquier herramienta de IA en particular.

## ¿Quién es usted?

- [Soy estudiante](#si-es-estudiante) · [Folleto para estudiantes](#folleto-para-el-estudiantado-que-usa-ia-para-estudiar)
- [Soy docente o profesor](#si-es-docente-o-profesor) · [Folleto para docentes](#folleto-para-el-profesorado-que-ayuda-al-estudiantado-a-aprender-con-ia)
- [Soy madre, padre o cuidador](#si-es-madre-padre-o-cuidador) · [Folleto para familias](#folleto-para-madres-padres-y-cuidadores-que-ayudan-a-sus-hijos-a-aprender-con-ia)
- [Soy diseñador instruccional](#si-es-diseñador-instruccional) · [Folleto para diseño instruccional](#folleto-para-diseñadores-instruccionales-que-deciden-qué-debe-hacer-la-ia)
- [Ofrezco desarrollo profesional o de la facultad](#si-ofrece-desarrollo-profesional-o-de-la-facultad) · [Folleto para desarrollo de la facultad](#folleto-para-desarrolladores-de-la-facultad-que-ayudan-al-profesorado-a-tomar-decisiones-sobre-ia)
- [Desarrollo software educativo o herramientas de IA](#si-desarrolla-software-educativo-o-herramientas-de-ia) · [Folleto para desarrolladores](#folleto-para-desarrolladores-de-software-educativo-que-diseñan-herramientas-de-ia)
- [Soy administrador educativo o responsable de políticas](#si-es-administrador-educativo-o-responsable-de-políticas) · [Folleto para administradores](#folleto-para-administradores-educativos-y-responsables-de-políticas-que-toman-decisiones-sobre-ia)
- [Investigo en educación](#si-investiga-en-educación) · [Folleto para investigadores](#folleto-para-investigadores-que-estudian-si-la-ia-mejora-el-aprendizaje)

Si solo tiene un par de minutos, pruebe el folleto para su rol. Cada uno incluye un hallazgo de investigación, algunas prácticas que vale la pena reconsiderar y sugerencias que puede usar de inmediato. La discusión más extensa sigue a cada folleto.

## Si es estudiante

### Folleto para el estudiantado que usa IA para estudiar

**La versión breve.** Puede pasar una hora estudiando con IA, entender todo lo que le dice y aun así obtener un mal resultado en el examen. ¿Cuánto de esa hora dedicó a intentar recordar, explicar o usar algo usted mismo? Para variar, pida a la IA que le haga algunas de las preguntas.

En [[kreijkes-llm-note-taking-reading-comprehension-2026|un experimento en siete escuelas secundarias]], el estudiantado generalmente prefirió usar un chatbot a tomar apuntes. Tres días después, el estudiantado obtuvo puntuaciones más altas en las tres medidas de aprendizaje después de tomar apuntes que después de usar solo el chatbot.

**Cómo usaría la IA para estudiar**

- **Antes de pedir una explicación, intente dar una.** Cierre el libro. Anote lo que recuerda. Dibuje un diagrama. Empiece el problema. Ahora tiene una idea mucho mejor de qué preguntar.
- **Si está perdido, pida ayuda.** Pida un ejemplo resuelto de un problema *similar*. Tape el paso siguiente y compruebe si puede averiguar qué hacer y por qué.
- **Pida a la IA que le tome un cuestionario.** «Hazme una pregunta a la vez. Haz que use lo que he aprendido en una situación nueva. Espera mi respuesta. Pregúntame por qué otra respuesta podría parecer correcta.»
- **No deje que la IA tenga la última palabra.** Cuando esté de acuerdo con usted, compruebe la parte de la que está menos seguro con los materiales del curso. Si no puede resolver un desacuerdo, muestre ambas explicaciones a su docente o a un tutor.
- **Averigüe qué está permitido en cada tarea.** Si va atrasado, pregunte a su docente qué abordar primero. Que la IA le termine el trabajo de esta semana puede hacer que el de la próxima sea considerablemente más difícil.

**Antes de su próximo examen**, prediga cuántas de diez preguntas de práctica responderá correctamente. Inténtelo en condiciones de examen. Unos días después, intente preguntas distintas sobre lo que falló. ¿Qué hábitos de estudio vale la pena conservar?

### ¿Cuánto está aprendiendo en realidad?

Piense en la última tarea que completó con ayuda de IA.

- Si tuviera que completar una tarea similar mañana sin IA, ¿qué tan bien cree que lo haría?
- ¿Podría explicar sus respuestas a otra persona? ¿Podría explicar por qué algunas respuestas alternativas serían incorrectas?
- Si la IA le hubiera dado una respuesta incorrecta, ¿qué probabilidad habría de que lo hubiera notado?
- ¿Alguna vez le ha ido bien en las tareas y después se ha sorprendido de lo mal que le fue en un examen sobre el mismo material?

Antes de seguir leyendo, quizá convenga que intente responder una de las preguntas de esa tarea sin mirar sus respuestas anteriores.

¿Cómo le fue?

### «Pero entendí todo lo que la IA me explicó.»

Probablemente sí. Lamentablemente, entender algo mientras alguien se lo explica no significa necesariamente que vaya a poder recordarlo o aplicarlo después.

¿Alguna vez ha visto a alguien tocar un instrumento musical, jugar un deporte, dibujar o resolver un problema de matemáticas y le ha parecido relativamente fácil, hasta que lo intentó usted?

Algo parecido ocurre cuando estudia. Releer sus apuntes, ver videos y leer explicaciones generadas por IA pueden darle una *sensación de saber* engañosa.

La psicología estudia esto como parte de la [[metacognition|metacognición]] (nuestra capacidad de monitorear y regular nuestro propio pensamiento y aprendizaje).

En un [[kreijkes-llm-note-taking-reading-comprehension-2026|estudio con estudiantes de siete escuelas secundarias]], el estudiantado aprendió sobre acontecimientos históricos tomando apuntes, interactuando con un chatbot de IA o haciendo ambas cosas.

Al estudiantado le resultó más fácil, más ameno y más útil usar el chatbot que tomar apuntes.

Tres días después, el estudiantado obtuvo puntuaciones más altas después de tomar apuntes que después de usar solo el chatbot en **las tres medidas de aprendizaje**, incluida la [[reading-education|comprensión lectora]].

Lamentablemente, cuánto *siente* que está aprendiendo no es necesariamente un buen indicio de cuánto está aprendiendo en realidad.

### «¿Por qué tengo que aprender esto si la IA puede hacerlo por mí?»

En realidad es una buena pregunta, y sus docentes deberían estar preparados para responderla.

Sin duda hay cosas que probablemente no necesitará dedicar tanto tiempo a aprender a hacer en el futuro.

Sin embargo, suponga que contrata a alguien para preparar sus impuestos, diseñar un puente, diagnosticar una condición médica o desarrollar software para su empresa.

¿Se sentiría cómodo contratando a alguien que supiera pedirle a la IA que hiciera esas cosas pero no pudiera decirle si los resultados eran correctos?

Una de las dificultades de volverse [[reducing-over-reliance|demasiado dependiente de la IA]] cuando uno está aprendiendo algo por primera vez es que puede estar saltándose justamente algunas de las experiencias que con el tiempo le permitirían usar la IA con eficacia y reconocer sus errores.

Cuanto más sabe de un tema, más útil puede llegar a serle la IA.

### Algunas sugerencias para estudiar con IA

**1. Intente responder la pregunta usted primero.**

Aunque esté bastante seguro de que se equivocará.

Intentar responder una pregunta puede ayudarle a identificar lagunas en su comprensión y darle algo concreto que buscar cuando reciba retroalimentación.

Si no tiene ni idea de por dónde empezar, pida un [[worked-examples|ejemplo resuelto]] de cómo resolver un problema similar.

**2. Haga que la IA le tome un cuestionario en lugar de solo explicarle cosas.**

Una de las estrategias de estudio más eficaces es la [[retrieval-spacing-interleaving|práctica de recuperación]] (evaluarse a uno mismo).

Por ejemplo, podría probar la siguiente instrucción con material que tenga permitido compartir.

> Estoy estudiando para un examen de introducción a la psicología. Hazme una pregunta a la vez basándote en estos objetivos de aprendizaje. Incluye situaciones en las que tenga que aplicar lo aprendido. Espera mi respuesta antes de darme retroalimentación. Si me equivoco en algo, ayúdame a entender por qué. De vez en cuando hazme una pregunta distinta sobre algo que fallé antes.

Probablemente le resulte más difícil que pedirle a la IA que le genere una guía de estudio.

En parte, esa es la razón para hacerlo.

**3. Use la IA para entender por qué se está equivocando.**

> Así es como intenté resolver este problema. ¿En qué punto empecé a equivocarme? Todavía no me resuelvas el resto.

**4. Distribuya su estudio a lo largo de varios días.**

Pida a la IA que le ayude a planificar varias sesiones de estudio más cortas. De vez en cuando vuelva a practicar material de antes en el semestre.

Poder responder una pregunta cinco minutos después de estudiar algo es un logro bastante más fácil que poder responderla dos semanas después.

**5. Busque una segunda opinión (sobre todo cuando la IA está de acuerdo con usted).**

Las herramientas de IA a veces dan la razón a los usuarios incluso cuando están equivocados (véase [[ai-sycophancy|adulación de la IA]]).

Compruebe la información importante en su libro de texto, los materiales del curso, las fuentes originales, sus docentes, sus tutores, etc.

**6. Averigüe qué usos de la IA están permitidos en cada tarea.**

Algo que se fomenta en un curso puede considerarse trampa en otro. Incluso dentro del mismo curso, el uso apropiado de la IA puede variar de una tarea a otra.

Y si está usando IA porque se siente desbordado, confundido, atrasado en su trabajo o preocupado por reprobar, considere decirle a su docente que está teniendo dificultades. Puede tener muchas más opciones para [[help-seeking|pedir ayuda]] de las que cree.

### Algo que probar esta semana

Antes de su próximo examen, prediga qué calificación obtendrá. Después haga un examen de práctica sin mirar sus apuntes ni pedir ayuda a la IA.

Compare su puntuación prevista con la real.

Puede que aprenda algo mucho más útil sobre cómo prepararse para su examen de lo que aprendería dedicando ese mismo tiempo a releer sus apuntes.

**Véase también**

- [[study-with-ai|¿Cómo debería usar la IA para estudiar y aprender de forma eficaz?]]
- [[prepare-students-ai-careers|¿Cómo me preparo para una carrera profesional con IA?]]
- [[verify-ai-output|¿Cómo puedo verificar la información generada por IA?]]
- [[cognitive-offloading|Descarga cognitiva]]
- [[help-seeking|Búsqueda de ayuda]]

## Si es docente o profesor

### Folleto para el profesorado que ayuda al estudiantado a aprender con IA

**La versión breve.** Suponga que pudiera impedir que cada estudiante de su curso use IA para hacer trampa. ¿Empezarían ahora antes, leerían con más cuidado, pedirían ayuda y usarían su retroalimentación? Cree esas oportunidades dentro de su curso. Por ejemplo, deje que el estudiantado use su retroalimentación para mejorar su calificación.

En [[generative-ai-guardrails-harm-learning|un experimento de matemáticas en secundaria]], el estudiantado con un chatbot de propósito general obtuvo **48% más en los problemas de práctica y 17% menos en un examen posterior sin IA** que el grupo de comparación. El estudiantado que usó un tutor de IA diseñado con la ayuda de docentes no mostró una diferencia significativa en el examen respecto del grupo de comparación.

**Qué reconsideraría en mi propio curso**

- **¿Qué gana los puntos?** Pruebe una tarea con IA. ¿Por qué podría obtener puntaje completo sin saber cómo hacerla? Si se espera que el estudiantado evalúe evidencia, otorgue puntos por explicar por qué rechazó una fuente verosímil.
- **¿Cuándo debería usar IA el estudiantado?** Distinga lo que tendrá que hacer de forma independiente, lo que hará con IA y cuándo tendrá que cuestionarla. Dé ejemplos con cada tarea. «Puedes pedirle a la IA objeciones a tu argumento. Tú decides cuál merece una respuesta y explicas por qué.»
- **¿Por qué el estudiantado le entrega el trabajo a la IA?** Pregúnteles. Si están esperando hasta la medianoche para empezar, hagan juntos los primeros cinco minutos una semana antes. Si no saben cómo empezar, acompáñenlos con un ejemplo.
- **¿Para qué está usando usted la IA?** Pida a la IA que redacte ejemplos contrastantes para su discusión. Revíselos usted. Revise cualquier retroalimentación generada por IA antes de pasársela. No use una [[should-we-use-ai-detectors|puntuación de detector]] como prueba de trampa.

**Compruebe una semana después.** ¿Puede el estudiantado evaluar una fuente nueva, explicar un resultado sorprendente o adaptar una solución? Mantenga los ajustes razonables. Si el objetivo es juzgar recomendaciones de IA, incluya algunas recomendaciones cuestionables.

### Un pequeño experimento mental

Imagine un estudiante que hace lo siguiente.

- No asiste a sus clases ni ve sus [[video-education|videos instruccionales]].
- No lee las lecturas asignadas.
- Usa IA para completar la mayor parte de las tareas, los ensayos y las publicaciones de discusión.
- Memoriza la información suficiente para aprobar los cuestionarios o exámenes que queden.
- Termina el semestre con relativamente pocos conocimientos o habilidades adicionales.

¿Qué calificación podría llegar a recibir ese estudiante en su curso?

¿Una A? ¿Una B? ¿Una C?

Ahora imagine a otro estudiante que hace todas las lecturas, asiste a clase, se esfuerza con las tareas, comete errores, recibe retroalimentación y mejora sustancialmente su comprensión y sus habilidades a lo largo del semestre.

¿Podría ese estudiante recibir una calificación más baja que el primero?

Si es así, quizá convenga que reconsidere algunos aspectos del diseño de su curso y de sus prácticas de calificación.

Dicho sea de paso, alguna versión de este problema existía mucho antes de ChatGPT.

### «Mi mayor problema con la IA es que el estudiantado la usa para hacer trampa.»

Sin duda es una preocupación legítima.

Sin embargo, imagine que mañana alguien inventa un [[ai-detection|detector de IA]] completamente preciso que funciona con todas las herramientas de IA actuales y futuras.

¿Qué porcentaje de su estudiantado haría ahora lo siguiente?

- ¿Leer las lecturas asignadas?
- ¿Empezar a trabajar en las tareas antes?
- ¿Estudiar con más eficacia?
- ¿Buscar ayuda cuando encuentra dificultades?
- ¿Aplicar la retroalimentación que usted le da?
- ¿Recordar y usar lo que aprendió seis meses después de terminar su curso?

Eliminar una forma de evitar el aprendizaje no hace que el estudiantado se dedique necesariamente a las actividades que le ayudarían a aprender.

Y, por supuesto, hoy no tenemos nada parecido a un detector de IA completamente preciso. Los detectores existentes pueden identificar erróneamente escritura humana, no detectar escritura generada por IA y afectar de manera desproporcionada a algunos grupos de estudiantes. Yo recomendaría no usar las puntuaciones de los detectores para establecer que un estudiante hizo trampa.

Véase [[should-we-use-ai-detectors|¿Deberíamos usar detectores de IA?]].

### Reconsidere qué evalúan sus tareas

Suponga que uno de sus objetivos de aprendizaje es que el estudiantado pueda evaluar la credibilidad de la información.

Usted pide al estudiantado escribir un trabajo de investigación que incorpore cinco fuentes académicas.

Antes, en el proceso de completar esa tarea, el estudiantado quizá tenía que hacer todo lo siguiente.

1. Identificar una pregunta investigable.
2. Buscar información relevante.
3. Leer y comparar varias fuentes.
4. Evaluar la credibilidad de esas fuentes.
5. Conciliar hallazgos contradictorios.
6. Desarrollar y comunicar un argumento basado en evidencia.

Hoy la IA puede completar potencialmente los seis pasos.

Aunque el trabajo resultante sea excelente, ¿cuánto puede inferir sobre la capacidad del estudiante para hacer cualquiera de esas cosas?

Esto es un asunto de [[assessment-validity|validez de la evaluación]].

Quizá convenga incorporar algunas de las siguientes actividades a la tarea.

| En lugar de depender por completo de… | También podría pedir al estudiantado que… |
| --- | --- |
| Una bibliografía | Explique por qué incluyó una fuente y rechazó otra. |
| Una [[meta-analysis-systematic-review|revisión de la literatura]] | Concilie dos hallazgos de investigación aparentemente contradictorios. |
| Un problema de matemáticas resuelto | Diagnostique un error en la solución de otra persona. |
| Un informe de laboratorio | Explique un resultado inesperado y proponga un experimento de seguimiento. |
| Un programa de computadora | Modifique el programa en respuesta a un nuevo requisito. |
| Una publicación de discusión | Responda a una objeción concreta de un compañero y reconsidere su posición original. |
| Un trabajo final | Explique dos revisiones sustantivas que hizo y por qué. |

Por supuesto, la IA también puede ayudar potencialmente al estudiantado a completar estas actividades adicionales.

Esa es una razón por la que no dedicaría demasiado tiempo a idear tareas a prueba de IA por completo. En lugar de eso, procure reunir varios tipos distintos de evidencia del aprendizaje del estudiantado, incluidas oportunidades para que demuestre su comprensión en condiciones apropiadas para la habilidad que está evaluando.

En un [[asynchronous-online-courses-ai|curso en línea asíncrono]], esto podría incluir breves conferencias individuales, explicaciones grabadas accesibles, casos interactivos u oportunidades periódicas de aplicar material aprendido antes a situaciones desconocidas.

Véase [[redesign-assessment-ai-era|Rediseñar la evaluación para la era de la IA]].

### Reconsidere por qué su estudiantado usa IA

Si un estudiante está usando IA para que le complete las tareas, ¿qué está causando esa conducta?

Quizá el estudiante…

- Ve poca relevancia en la tarea.
- Cree que todos los demás usan IA.
- Esperó hasta el último minuto.
- No cree que sea capaz de completar la tarea con éxito.
- Tiene dos trabajos y cuida a familiares.
- No sabe cómo estudiar ni cómo empezar.
- Le preocupa más perder puntos que aprender.
- Ha descubierto que puede obtener una mejor calificación si la IA completa la tarea.

¿La misma intervención funcionaría igual de bien para los ocho estudiantes?

Probablemente no.

Varias teorías psicológicas bien establecidas pueden ayudarnos a pensar en estos asuntos.

| Teoría o marco | Preguntas que podría hacerse sobre su curso |
| --- | --- |
| [[self-determination-theory|Teoría de la autodeterminación]] | ¿El estudiantado tiene opciones significativas? ¿Oportunidades de experimentar éxito? ¿Conexiones con otras personas? |
| [[theory-of-planned-behavior|Teoría de la conducta planificada]] | ¿Qué cree el estudiantado sobre usar IA? ¿Qué cree que hace su grupo de clase? ¿Qué tan capaz se siente de completar el trabajo por su cuenta? |
| [[self-efficacy|Autoeficacia]] | ¿El estudiantado tiene evidencia suficiente de que puede tener éxito con su propio esfuerzo? |
| [[self-regulated-learning|Aprendizaje autorregulado]] | ¿El estudiantado ha aprendido a planificar, monitorear su comprensión, pedir ayuda y ajustar sus estrategias de aprendizaje? |
| [[belonging|Pertenencia social]] | ¿El estudiantado se siente cómodo admitiendo que tiene dificultades? |

Estas ofrecen muchas más posibilidades de abordar el [[ai-misuse-learning-harm|mal uso de la IA]] que simplemente añadir otro párrafo a su programa de estudios.

Por ejemplo, si la procrastinación contribuye al mal uso de la IA, podría pedir al estudiantado completar los primeros cinco minutos de una tarea importante durante la clase o como parte de una actividad en línea anterior.

Si el estudiantado duda de su capacidad para tener éxito, proporcione ejemplos de las dificultades y mejoras de estudiantes anteriores, oportunidades de práctica de bajo riesgo y retroalimentación que pueda usar de verdad antes de recibir una calificación final.

### «Pero el estudiantado usará IA en su carrera profesional. ¿No deberíamos dejar que la use ahora?»

A menudo, sí.

Sin embargo, considere la diferencia entre lo que una contadora con experiencia y un estudiante que empieza a estudiar contabilidad podrían aprender al usar IA para preparar un estado financiero.

La contadora puede ahorrar tiempo al completar algo que ya aprendió a hacer. El estudiante puede ahorrar tiempo al evitar la actividad mediante la cual habría aprendido a hacerlo.

Podría distinguir entre tres objetivos instruccionales distintos.

- **Aprender a realizar una habilidad de forma independiente.** Haga que el estudiantado practique y demuestre la habilidad por su cuenta, con el apoyo instruccional adecuado.
- **Aprender a realizar una habilidad con IA.** Enseñe al estudiantado a usar la IA con eficacia y a reconocer y corregir sus errores.
- **Aprender cuándo y si conviene usar IA.** Haga que el estudiantado compare alternativas y justifique sus decisiones.

Los tres podrían ser objetivos de aprendizaje en el mismo curso.

### Haga más específicas sus políticas sobre IA

En lugar de limitarse a decir al estudiantado que la IA está permitida o prohibida, proporcione algunos ejemplos asociados a la tarea concreta.

Por ejemplo, para un trabajo de investigación, podría dar al estudiantado estas pautas.

- **Fomentado.** Pida a la IA que sugiera posibles contraargumentos a su propia tesis.
- **Permitido con declaración.** Obtenga retroalimentación sobre la organización de su borrador y explique qué sugerencias incorporó.
- **No permitido.** Entregar un análisis de fuentes generado por IA que usted no ha leído.

Explique por qué ha establecido estas distinciones en términos de lo que el estudiantado está aprendiendo a hacer. Véase [[course-ai-policy|¿Cómo redacto una política de IA para un curso y la comunico al estudiantado?]].

### ¿Y el uso de la IA por su cuenta?

Aquí también hay hallazgos prometedores.

En un [[roy-chatgpt-lesson-preparation-nfer-2024|estudio aleatorizado en 68 escuelas secundarias de Inglaterra]], el profesorado de ciencias que usó ChatGPT dedicaba aproximadamente 56 minutos a la semana a preparar lecciones y recursos para las clases estudiadas, frente a 82 minutos del grupo de comparación. Los revisores independientes no encontraron una diferencia significativa en la calidad de los materiales.

Algunas cosas para las que podría probar a usar IA son las siguientes.

- Generar ejemplos y contraejemplos de un concepto difícil.
- Identificar posibles concepciones erróneas o aspectos confusos de una tarea.
- Desarrollar problemas de práctica adicionales con retroalimentación.
- Crear casos y escenarios relevantes para los intereses y las metas profesionales del estudiantado.
- Sugerir formas alternativas de explicar algo con lo que el estudiantado tiene dificultades.
- Identificar posibles desalineaciones entre sus objetivos de aprendizaje, sus actividades y sus evaluaciones.

Sería bastante más prudente a la hora de delegar en la IA la [[ai-grading-fairness-reliability|calificación]], la [[ai-feedback-at-scale|retroalimentación con consecuencias]] y las decisiones sobre estudiantes individuales. Revise usted mismo los materiales generados y proteja la [[privacy|privacidad del estudiantado]].

También podría considerar qué haría con el tiempo que ahorre. Por ejemplo, ¿podría dedicar un poco más de ese tiempo a interactuar con estudiantes que de otro modo recibirían relativamente poca atención individual?

### Algo que probar antes del próximo semestre

Elija una tarea importante de su curso. Complétela usted mismo con IA, en condiciones similares a las que tiene su estudiantado.

Después pregúntese lo siguiente.

1. ¿Qué tenía que saber para completar esta tarea?
2. ¿De qué podría haberme librado sin saber absolutamente nada?
3. ¿Cuáles de esas cosas quiero realmente que aprenda mi estudiantado?
4. ¿Qué cambios podría hacer para dar más práctica al estudiantado y obtener mejor evidencia de su aprendizaje?

**Véase también**

- [[reducing-over-reliance|¿Cómo evito que el estudiantado dependa en exceso de la IA?]]
- [[reduce-ai-cheating|¿Cómo puedo reducir las trampas con IA en mi curso?]]
- [[incorporating-ai-literacy|¿Cómo debería incorporar la alfabetización en IA a mi curso?]]
- [[asynchronous-online-courses-ai|La IA en los cursos en línea asíncronos]]
- [[what-not-to-do-ai-education|¿Qué deberían evitar hacer los educadores con la IA?]]

## Si es madre, padre o cuidador

### Folleto para madres, padres y cuidadores que ayudan a sus hijos a aprender con IA

**La versión breve.** No hace falta saber la respuesta para ser útil. Si usa IA, pídale formas de averiguar qué está pensando su hijo. Dé a su hijo la oportunidad de enseñarle algo.

Piense en la última vez que ayudó a su hijo. ¿Quién leyó las instrucciones, decidió qué probar, notó un error y averiguó cómo corregirlo? ¿Usted? ¿Su hijo? ¿El chatbot?

En [[paratutor-parent-child-tutoring|un pequeño estudio con 23 familias que trabajaban en problemas de matemáticas]], los niños de 10 a 12 años permanecieron más involucrados en el razonamiento cuando la IA ayudaba a los padres a guiarlos que cuando las familias usaban un chatbot de propósito general. Los investigadores estudiaron las conversaciones. No establecieron cuánto recordaban los niños después.

- **Sí, pregunte: «Muéstrame dónde te atascaste».** Dé a su hijo tiempo para explicar. Pregúntele si quiere una pista, un ejemplo o alguien que lo escuche mientras piensa.
- **No tome el control cuando tenga prisa.** Eso incluye pedir a la IA que reescriba la historia de su hijo o que termine los últimos problemas. Si esto sigue ocurriendo, dígale al docente cuánto tiempo está tomando el trabajo.
- **Sí, use la IA juntos cuando sea apropiado.** Elijan algo que le despierte curiosidad a su hijo. Pida a la IA una predicción que puedan probar juntos. «¿Cuál de estos objetos flotará?» Revisen juntos sus sugerencias. Pregunte: «¿Cómo podríamos averiguar si eso es cierto?»
- **No suponga que aplican las mismas reglas en todas partes.** Consulte con el docente qué está permitido. Elija herramientas apropiadas para la edad y mantenga los nombres, las calificaciones y la información privada de la familia fuera de las conversaciones.

**¿Qué elogia?** Si lo primero que preguntamos cada día es «¿Terminaste?», no deberíamos sorprendernos demasiado si terminar se convierte en la meta. De vez en cuando pruebe: «¿Qué puedes mostrarme cómo hacer ahora que no podías hacer la semana pasada?»

### ¿Cuándo debería preocuparse?

Suponga que su hijo antes dedicaba una hora a completar su tarea de matemáticas, con frecuencia se atascaba y de vez en cuando le pedía ayuda.

Ahora completa la tarea en 15 minutos, acierta casi todo y rara vez pide ayuda.

¿Consideraría que son buenas noticias?

Sin duda podrían serlo. Puede que haya desarrollado una comprensión mucho mejor del material.

También podría significar que otra persona o algo más está haciendo cada vez más del trabajo por él.

En un [[generative-ai-guardrails-harm-learning|experimento amplio con estudiantes de secundaria en matemáticas]], el estudiantado con acceso a un chatbot de IA de propósito general tuvo un desempeño 48% mejor en los problemas de práctica, pero después tuvo un desempeño 17% peor en un examen sin IA que el estudiantado que practicó sin ella.

### «Mi hijo no debería necesitar ayuda con la tarea.»

En realidad, aprender [[help-seeking|cómo y cuándo pedir ayuda]] es una habilidad importante en sí misma.

Piense en algunas de las distintas formas en que podría ayudar a un niño a aprender a andar en bicicleta.

Podría sostener la bicicleta mientras aprende a mantener el equilibrio, mostrarle cómo usar los frenos o ayudarle a levantarse después de una caída.

También podría sentarlo en un remolque de bicicleta y llevarlo por el vecindario.

Probablemente llegará mucho más lejos con el segundo enfoque.

El mismo problema se aplica a la ayuda con la tarea que ofrecen las madres, los padres, los tutores, los hermanos y la IA.

### Algunas cosas que puede probar

- Pregúntele de vez en cuando a su hijo que le enseñe algo que aprendió recientemente.
- Pregúntele qué le resultó difícil al principio y qué le ayudó a resolverlo.
- Pídale que le muestre un ejemplo de algo en lo que la IA se equivocó.
- Anímelo a intentar un problema antes de pedir ayuda, cuando sea apropiado.
- Si tiene dificultades, ayúdele a formular una pregunta concreta para su docente.
- Pregunte a su docente qué usos de la IA son apropiados para las actividades que está completando.
- Averigüe qué información recopila una herramienta de IA, para qué edades está destinada y qué supervisión o permiso se requiere.

No es necesario que usted sepa la respuesta para ser útil.

Por ejemplo, con una herramienta apropiada para su edad y aprobada, podría hacer la siguiente pregunta.

> Mi hijo tiene dificultades para entender por qué 1/4 es menor que 1/3. Sugiere una actividad que podamos hacer juntos con cosas que tengamos en casa. Incluye algunas preguntas que pueda hacer para descubrir qué está pensando.

Podrían terminar doblando dos hojas de papel idénticas, una en tercios y la otra en cuartos. Pida a su hijo que prediga qué trozo será más grande antes de poner uno encima del otro.

Dicho sea de paso, pedirle a un niño que explique lo que está pensando puede ser mucho más informativo que simplemente averiguar si acertó la respuesta.

### ¿Y si acusan a mi hijo de usar IA para hacer trampa?

Pregunte qué evidencia existe, qué decían las instrucciones de la tarea y si su hijo tiene la oportunidad de explicar su trabajo.

La [[should-we-use-ai-detectors|puntuación de un detector de IA]] por sí sola no puede establecer que un estudiante hizo trampa.

Y si su hijo está volviéndose demasiado dependiente de la IA, trate de averiguar por qué. La [[anxiety-and-stress|ansiedad]], las dificultades con el material, la falta de confianza, las presiones de tiempo y la incertidumbre sobre las expectativas pueden requerir distintos tipos de apoyo.

**Véase también**

- [[parents-and-families|Madres, padres y familias]]
- [[ai-guidance-children-under-13|¿Cómo deberían abordar la IA los padres y el profesorado con niños menores de 13 años?]]
- [[ai-anxiety-wellbeing|¿Cómo afecta la IA a la ansiedad y el bienestar del estudiantado, y qué podemos hacer?]]

## Si es diseñador instruccional

### Folleto para diseñadores instruccionales que deciden qué debe hacer la IA

**La versión breve.** Encuentre los verbos en sus objetivos de aprendizaje. Ahora mire la actividad. ¿Quién *compara*, *diagnostica*, *interpreta*, *diseña* o *defiende* algo en realidad? Deje que la IA elimine los obstáculos para practicar esas habilidades. Deje la práctica.

Un estudiante puede sostener una conversación extensa con un tutor de IA contribuyendo muy poco pensamiento original. Contar el número de interacciones no le dirá cuán involucrado intelectualmente estaba el estudiante.

En [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|dos lecciones de física universitaria]], el estudiantado obtuvo ganancias inmediatas mayores con un tutor de IA diseñado especialmente que en una clase de aprendizaje activo. Eso nos dice algo sobre esas lecciones. No nos dice qué ocurrirá si ponemos una ventana de chat junto a una lectura asignada.

**Cuatro decisiones de diseño que vale la pena revisitar**

- **¿Qué dificultades deberían desaparecer?** Deje que la IA ayude al estudiantado a navegar por materiales, escuchar un pasaje o traducir instrucciones. Si el objetivo es conciliar relatos en conflicto, deje el desacuerdo para que el estudiantado lo resuelva.
- **¿Qué aporta quien aprende?** Si el estudiantado hace clic para ver una explicación, pruebe a pedirle que escriba la suya primero. Después haga que parejas resuelvan una diferencia entre sus explicaciones. Véase el [[icap-framework|marco ICAP]].
- **¿Quién necesita cuánta ayuda?** Dé a los principiantes un ejemplo resuelto. Deje parte del siguiente para que lo terminen. Ponga pistas disponibles a solicitud. Retire gradualmente las pistas a medida que el estudiantado mejora. Mantenga disponibles los subtítulos, los lectores de pantalla y otros ajustes razonables.
- **¿Qué ocurre después de la retroalimentación?** Dé al estudiantado la oportunidad de revisar, explicar una decisión y volver a intentarlo en una situación distinta. Una explicación en la última pantalla de una lección puede llegar demasiado tarde para ser muy útil.

**Añada dos columnas a su guion gráfico.** «¿Qué hace quien aprende?» y «¿Qué hace la IA?» Si un verbo de su objetivo aparece solo en la columna de la IA, ha encontrado un buen lugar para empezar a rediseñar.

### ¿Quién está aprendiendo?

Suponga que desarrolló una lección en línea en la que el estudiantado antes tenía que hacer lo siguiente.

- Leer varios artículos.
- Identificar las ideas más importantes.
- Comparar distintas explicaciones.
- Organizar esas ideas en un mapa conceptual.
- Explicar las relaciones entre los conceptos.

Usted decide hacer la lección más atractiva y accesible incorporando una herramienta de IA que resume los artículos, identifica las ideas principales, genera un mapa conceptual y explica las relaciones entre los conceptos.

Al estudiantado le encanta. Completa la actividad en la mitad del tiempo.

¿Qué pasó con los objetivos de aprendizaje?

Puede que acabe de automatizar con éxito la mayor parte de la actividad de aprendizaje.

### «Pero estamos reduciendo la carga cognitiva.»

Reducir la [[cognitive-load-theory|carga cognitiva]] sin duda puede ser útil, sobre todo para el estudiantado que no conoce bien un tema.

Sin embargo, las implicaciones instruccionales dependen bastante de *cuáles* actividades cognitivas está eliminando.

Por ejemplo, considere dos usos de la IA en un curso de historia.

- La IA ayuda a un estudiante a navegar por una colección de documentos históricos mal organizada.
- La IA identifica las perspectivas en conflicto en esos documentos y desarrolla una interpretación de por qué difieren.

Si el objetivo de aprendizaje implica interpretar relatos históricos en conflicto, hay una diferencia bastante importante entre estos dos usos.

Un mismo resumen generado por IA puede ser sumamente útil para un objetivo de aprendizaje y contraproducente para otro.

Véase [[cognitive-offloading|Descarga cognitiva]] y [[worked-examples|Ejemplos resueltos]].

### Reconsidere qué constituye una actividad de aprendizaje interactiva

Un marco que me parece especialmente útil para pensar en actividades instruccionales mejoradas con IA es el [[icap-framework|marco ICAP]] de Michelene Chi.

Considere cuatro formas distintas de incorporar una explicación generada por IA a una lección.

| Tipo de implicación | Ejemplo |
| --- | --- |
| Pasiva | Leer una explicación generada por IA. |
| Activa | Resaltar las partes importantes de la explicación. |
| Constructiva | Desarrollar una explicación alternativa o identificar un supuesto no declarado. |
| Interactiva | Trabajar con otro estudiante para resolver un desacuerdo sobre la explicación, construyendo sobre el razonamiento del otro. |

Simplemente interactuar con un chatbot no constituye necesariamente una implicación interactiva en el sentido que pretende este marco. Un estudiante podría sostener una conversación extensa con una herramienta de IA aportando muy poco pensamiento original.

### Diseñe para reducir la dependencia del apoyo instruccional

Hay una larga tradición de investigación sobre el [[scaffolding|andamiaje]], los [[worked-examples|ejemplos resueltos]], el aprendizaje cognitivo por modelado y la práctica guiada que resulta especialmente pertinente para diseñar actividades de aprendizaje apoyadas por IA.

Por ejemplo, podría diseñar una secuencia en la que el estudiantado haga lo siguiente.

1. Estudie un ejemplo de alguien que resuelve un problema y explica sus decisiones.
2. Complete un problema resuelto en parte.
3. Resuelva un problema con pistas disponibles.
4. Resuelva un problema similar de forma independiente.
5. Aplique lo aprendido en una situación desconocida.
6. Evalúe una solución generada por IA que contiene un error verosímil.

La IA podría ser útil para desarrollar y apoyar cada una de esas actividades.

La cantidad y el tipo de asistencia que necesita el estudiantado variará mucho según su [[prior-knowledge|conocimiento previo]]. Exigir a un principiante absoluto que luche indefinidamente antes de recibir cualquier explicación puede ser tan contraproducente como darle de inmediato todas las respuestas.

### Reconsidere qué entiende por accesibilidad

La IA puede ofrecer una ayuda muy útil con la transcripción, la traducción, las representaciones alternativas, la organización, la lectura y la comunicación.

Tenga cuidado con suponer que un ajuste razonable interfiere con el aprendizaje solo porque hace algo más fácil.

Por ejemplo, si un estudiante usa [[speech-and-voice-technologies|texto a voz]] para acceder a un libro de texto de [[biology-education|biología]] y su objetivo es entender la respiración celular, ¿qué propósito educativo se cumpliría al dificultar el acceso de ese estudiante al texto?

La respuesta podría ser distinta en una actividad diseñada específicamente para evaluar la fluidez lectora independiente.

Véase [[ai-disabled-neurodivergent-learners|¿Cómo puede la IA apoyar al estudiantado con discapacidad y neurodivergente en mi curso?]].

### Algo que probar en su próximo proyecto de diseño

Añada dos columnas a su documento de alineación del curso o a su guion gráfico.

| Objetivo de aprendizaje | ¿Qué hace realmente quien aprende? | ¿Qué hace la IA? |
| --- | --- | --- |
| Evaluar explicaciones en competencia | Identificar supuestos y sopesar la evidencia | Ofrecer explicaciones alternativas para evaluar |
| Diagnosticar un error | Localizar y explicar el error | Generar ejemplos que contienen errores comunes |
| Comunicarse con un cliente | Hacer preguntas y responder a inquietudes | Simular un cliente con necesidades concretas |
| Desarrollar un argumento | Seleccionar evidencia y defender una posición | Plantear objeciones e identificar posibles debilidades |

Si la mayoría de los verbos de sus objetivos de aprendizaje se han trasladado a la columna de la IA, quizá convenga revisar su diseño.

**Véase también**

- [[designing-ai-into-learning|¿Cómo se debería diseñar la IA dentro de la experiencia de aprendizaje?]]
- [[learning-design|Diseño de aprendizaje]]
- [[transfer-of-learning|Transferencia del aprendizaje]]
- [[universal-design-for-learning|Diseño universal para el aprendizaje]]

## Si ofrece desarrollo profesional o de la facultad

### Folleto para desarrolladores de la facultad que ayudan al profesorado a tomar decisiones sobre IA

**La versión breve.** Si el profesorado sale de un taller más cómodo usando IA, ¿es eso necesariamente una buena noticia para el estudiantado? Pida al profesorado que traiga algo que enseñe, lo revise, lo pruebe y regrese con evidencia de lo que aprendió su estudiantado.

En [[ai-literacy-assessment-misalignment|un preprint con 288 docentes de K–12]], 43 docentes calificaron sistemáticamente su alfabetización en IA como relativamente alta y tuvieron un desempeño menor en una evaluación. Otros 59 mostraron el patrón opuesto. Algunos de nosotros quizá necesitemos un poco *menos* confianza en cómo estamos usando la IA.

**Qué cambiaría en el desarrollo de la facultad**

- **Empiece con un problema que el profesorado esté teniendo.** ¿El estudiantado entrega trabajos que no puede explicar? ¿Ignora la retroalimentación? ¿Espera demasiado para pedir ayuda? Esos problemas exigen cambios distintos en la enseñanza. Algunos no requerirán IA.
- **Deje que las personas descubran qué están suponiendo.** Antes de mostrar los resultados de un estudio, pida a los participantes que los predigan. Antes de demostrar una herramienta, pregunte qué creen que un estudiante podría saltarse si la usara en una de sus tareas.
- **Haga que los participantes practiquen la toma de decisiones.** Déles una explicación de IA verosímil pero engañosa, una retroalimentación que pasa por alto una concepción errónea o una acusación de trampa disputada. ¿Qué harían después? ¿Qué evidencia les cambiaría de opinión?
- **Dé a sus colegas tiempo para trabajar en sus propios cursos.** Junte a personas que enseñan habilidades similares. Pídales que revisen una tarea, diseñen práctica o planifiquen una comprobación de comprensión. Déles tiempo para probar las revisiones de los demás.
- **Haga seguimiento después de que hayan impartido la lección.** Pida a sus colegas que comparen algunos trabajos anonimizados del estudiantado. ¿Qué hizo el estudiantado de manera diferente? ¿Quién seguía teniendo dificultades? ¿Qué cambiaría la próxima vez?

**Un cambio en su formulario de evaluación.** Pregunte: «¿Qué va a poder practicar su estudiantado que antes no practicaba?» Ponga una fecha en el calendario para averiguar qué ocurrió.

### ¿Qué tan eficaz fue su último taller sobre IA?

¿Qué porcentaje de los participantes hizo después alguna de las siguientes cosas?

- Modificó una tarea o una evaluación.
- Cambió la forma en que daba retroalimentación.
- Incorporó una actividad de [[ai-literacy|alfabetización en IA]] a un curso.
- Cambió la forma en que abordaba las sospechas de conducta académica indebida.
- Reunió mejor evidencia del aprendizaje del estudiantado.

¿Cómo lo sabría?

A veces hacemos con el aprendizaje del profesorado las mismas suposiciones que animamos al profesorado a reconsiderar sobre el aprendizaje del estudiantado.

Damos una presentación, mostramos algunas herramientas interesantes, compartimos una lista de recursos y preguntamos a los participantes qué tan útil les pareció la experiencia.

Después esperamos que apliquen lo que aprendieron.

### «El profesorado necesita sentirse más cómodo usando IA.»

Algunas personas sin duda lo necesitan.

Otras quizá necesiten sentirse un poco menos cómodas con algunas de las formas en que ya la usan.

En un [[ai-literacy-assessment-misalignment|estudio con 288 docentes]], los investigadores compararon la alfabetización en IA autoinformada del profesorado con su desempeño en una evaluación de alfabetización en IA.

Entre los participantes, 43 se calificaron de manera sistemática como relativamente competentes mientras tenían un desempeño inferior en la evaluación. Otros 59 mostraron el patrón opuesto. En general, las relaciones entre la competencia percibida y la demostrada fueron débiles. Este estudio estaba disponible como preprint e involucraba a docentes de educación básica y media, así que sería prudente no generalizar las cifras exactas al profesorado [[higher-ed|universitario]].

Aumentar la confianza en el uso de la IA y aumentar la competencia en su uso son objetivos de desarrollo profesional distintos.

### Algunas alternativas al taller tradicional de herramientas de IA

**1. Pida a los participantes que intenten completar sus propias tareas con IA.**

Pídales que identifiquen qué podría evitar aprender el estudiantado y aun así completar la tarea con éxito.

Después déles tiempo para rediseñarla.

**2. Pida a los participantes que evalúen algunos ejemplos reales.**

Aquí hay algunas posibilidades, usando ejemplos ficticios o debidamente anonimizados cuando sea necesario.

- Tres trabajos de estudiantes, algunos escritos con ayuda de IA.
- Varias preguntas de opción múltiple generadas por IA que contienen distintos tipos de problemas.
- Retroalimentación generada por IA sobre una respuesta de estudiante con errores intencionales.
- Un caso de [[academic-integrity|integridad académica]] estudiantil con evidencia ambigua.
- Un plan de clase generado por IA que se ve impresionante pero ofrece pocas oportunidades de práctica al estudiantado.

Pida a los participantes que tomen decisiones individualmente antes de comentarlas con sus colegas.

**3. Incorpore la predicción y la retroalimentación a sus talleres.**

Antes de presentar hallazgos de investigación, pida a los participantes que los predigan.

Por ejemplo, en un [[generative-ai-guardrails-harm-learning|experimento de matemáticas en secundaria]], el estudiantado practicó con un chatbot de propósito general, con un tutor de IA diseñado especialmente o sin IA. ¿Qué grupo esperarían los participantes que tuviera el mejor desempeño en un examen sin IA? ¿Qué tan seguros están de que pueden identificar escritura generada por IA?

Las personas pueden estar más dispuestas a reconsiderar una creencia cuando primero han tenido la oportunidad de reconocer que la sostienen.

Véase [[refutation-text|Texto de refutación]] y [[misconceptions|Concepciones erróneas]].

**4. Desarrolle comunidades de aprendizaje [[discipline-specific-aied|específicas de cada disciplina]].**

Un docente de lengua, un docente de soldadura, un docente de enfermería y un docente de cálculo pueden tener preocupaciones muy distintas sobre la IA.

Dé a los participantes oportunidades de trabajar con colegas en problemas concretos asociados a la enseñanza de sus disciplinas.

**5. Haga seguimiento después del taller.**

Por ejemplo, podría organizar un programa de tres sesiones.

| Sesión | Actividad |
| --- | --- |
| Antes del semestre | Rediseñar una tarea existente con colegas. |
| Durante el semestre | Examinar el trabajo del estudiantado, sus preguntas y las dificultades inesperadas. |
| Después del semestre | Evaluar los resultados, revisar la tarea y compartir ejemplos. |

### Algo que reconsiderar

Suponga que mañana desaparecieran todas las herramientas de IA que mostró en sus talleres el año pasado.

¿Cuánto de lo que aprendieron los participantes seguiría siendo útil para ellos?

El conocimiento sobre [[assessment|diseño de evaluación]], [[motivation|motivación del estudiantado]], [[feedback|retroalimentación]], [[learning-theories|ciencia del aprendizaje]], [[accessibility|accesibilidad]], [[verify-ai-output|verificación]] y [[ethics|toma de decisiones éticas]] probablemente sobreviviría a bastantes cambios tecnológicos.

Yo convertiría esos temas en ejes recurrentes de todo un programa de desarrollo profesional sobre IA.

**Véase también**

- [[faculty-development-ai|¿Cómo diseño un desarrollo profesional docente en IA que cambie realmente la práctica?]]
- [[faculty-ai-competencies|¿Qué competencias necesita el profesorado en relación con la IA?]]
- [[educational-development|Desarrollo educativo]]

## Si desarrolla software educativo o herramientas de IA

### Folleto para desarrolladores de software educativo que diseñan herramientas de IA

**La versión breve.** Una función puede funcionar exactamente como se diseñó y facilitar que el estudiantado evite aprender. Antes de lanzarla, pregunte qué practicará *más* el estudiantado y qué practicará *menos*.

Dicho sea de paso, la persona que mejor podría aprovechar su función de IA quizá sea un docente o un tutor. En [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|un estudio aleatorizado de Tutor CoPilot]], 66% del estudiantado cuyos tutores humanos tenían acceso a sugerencias de IA aprobó una comprobación al final de la sesión, frente a 62% del grupo de comparación. No hubo una diferencia significativa en las pruebas de matemáticas de fin de año.

**Decisiones que revisar antes de su próximo lanzamiento**

- **Mire la acción predeterminada.** ¿«Mejorar mi escritura» reemplaza un párrafo? Pruebe señalar una oración ambigua y dejar que quien escribe la revise. Si escribir con el teclado es el obstáculo, ofrezca dictado.
- **No suponga que sabe por qué alguien cometió un error.** Podría malinterpretar el concepto, las instrucciones o la interfaz. Haga una pregunta que distinga esas posibilidades. Deje que las personas corrijan los supuestos de la herramienta.
- **Dé a quien aprende control sobre la ayuda.** Ofrezca ejemplos, pistas, deshacer y una forma de empezar de nuevo. No atrape a un principiante en una serie interminable de preguntas. Deje terminar a un estudiante que dice «Espera, ya lo veo».
- **Pruebe qué podría salir mal para distintos usuarios.** Pruebe una respuesta correcta con un razonamiento defectuoso y una solución válida ausente de la clave de respuestas. ¿Puede un estudiante que usa lector de pantalla revisar y corregir la retroalimentación? Dé al estudiantado una forma de comunicarse con una persona. ¿Puede la función trabajar sin almacenar sus conversaciones?

**¿Qué le convencería de que la función ayudó?** Pruebe una tarea nueva más adelante. Informe por separado qué puede hacer el estudiantado de forma independiente, qué puede hacer con ayuda y si puede reconocer un error de IA. Una sola puntuación de «dominio» puede ocultar esas tres distinciones.

### ¿Su producto pasaría esta prueba?

Suponga que el estudiantado usa su aplicación educativa durante un semestre completo.

Sus puntuaciones dentro de la aplicación mejoran. Completan más actividades. Informan que les resulta útil. El profesorado informa que les ahorra tiempo.

Después alguien evalúa de forma independiente la capacidad del estudiantado para aplicar lo aprendido a problemas desconocidos.

No hay diferencia entre el estudiantado que usó su aplicación y el que no la usó.

¿Seguiría considerando exitoso su producto?

Posiblemente, según su propósito y sus costos. Pero si afirma que mejora el aprendizaje, tiene un problema.

### «Cuando la IA subyacente sea lo bastante inteligente, tendremos un tutor excelente.»

Imagine que contrata a un tutor de cálculo que puede hacer lo siguiente.

- Resolver correctamente todos los problemas de su libro de texto.
- Generar al instante una explicación de cada solución.
- Dar al estudiantado respuestas completas siempre que las pida.

El tutor rara vez averigua qué está pensando el estudiantado, no nota cuándo se está volviendo cada vez más dependiente de la asistencia y no tiene idea de qué recuerda de una sesión a otra.

¿Consideraría que esa persona es un tutor excelente?

Saber mucho de un tema y saber cómo ayudar a otra persona a aprenderlo son competencias distintas.

Esta distinción tiene una larga historia en la investigación educativa (véase [[tpack|conocimiento pedagógico del contenido y TPACK]]).

### Cada decisión de interfaz es potencialmente una decisión instruccional

Considere algunas de las alternativas disponibles cuando un estudiante se enfrenta a un problema difícil.

| Función | Alternativa que vale la pena investigar |
| --- | --- |
| Mostrar la respuesta | Mostrar un ejemplo resuelto relacionado |
| Generar una explicación | Preguntar primero al estudiante qué cree que está pasando |
| Reescribir mi ensayo | Identificar un aspecto que necesita aclaración |
| Dame otra pista | Pedir al estudiante que aplique la pista anterior |
| ¡Felicidades! | Explicar qué parte del razonamiento fue eficaz |
| Continuar a la siguiente lección | Programar una oportunidad posterior para recuperar y aplicar el concepto |
| Mostrar una puntuación de dominio | Mostrar qué puede hacer el estudiante de forma independiente y con asistencia |

Son hipótesis de diseño que vale la pena poner a prueba. Parte del estudiantado necesitará instrucción más explícita, y convertir cada interacción en una serie interminable de [[socratic-method|preguntas socráticas]] puede ser frustrante e ineficaz.

### Considere desarrollar herramientas de IA para quienes ayudan a aprender al estudiantado

Uno de los ejemplos más interesantes es [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

En lugar de sustituir a los tutores humanos con IA, los investigadores desarrollaron una herramienta de IA que daba sugerencias a los tutores humanos durante las sesiones de tutoría.

En un experimento aleatorizado, el estudiantado cuyos tutores tenían acceso a la herramienta tenía **4 puntos porcentuales más de probabilidad de demostrar dominio** del tema en un ticket de salida. Entre el estudiantado que trabajaba con tutores peor valorados, la diferencia fue de 9 puntos porcentuales.

Esto sugiere alternativas interesantes a desarrollar un chatbot estudiantil de propósito general más.

Por ejemplo, ¿y si la IA ayudara a un docente o a un tutor a hacer alguna de las siguientes cosas?

- Identificar la concepción errónea subyacente de un estudiante.
- Idear una pregunta de seguimiento útil.
- Reconocer que varios estudiantes tienen la misma dificultad.
- Desarrollar una representación distinta de un concepto difícil.
- Notar qué estudiantes no están teniendo oportunidades de participar.

### Reconsidere qué significa personalización

Dar a cada estudiante una explicación ligeramente distinta del mismo material es una forma relativamente limitada de [[personalized-learning|personalización]].

Suponga que dos estudiantes responden incorrectamente la misma pregunta de matemáticas.

Uno no entiende las fracciones. El otro entiende las fracciones perfectamente bien, pero malinterpretó la redacción de la pregunta.

Probablemente necesiten intervenciones instruccionales distintas.

Un [[adaptive-learning|sistema adaptativo]] realmente útil debería ayudar a identificar esas diferencias, reconocer la incertidumbre de su diagnóstico y dar al estudiantado y al profesorado oportunidades de corregir sus supuestos.

### ¿Qué debería medir?

Además de la [[usability-research|usabilidad]], la implicación, la finalización y la satisfacción, considere medir lo siguiente.

- El desempeño en evaluaciones desarrolladas de forma independiente.
- La retención varias semanas o meses después.
- La [[transfer-of-learning|transferencia a problemas y situaciones desconocidos]].
- Los cambios en la cantidad de asistencia que necesita el estudiantado.
- La capacidad del estudiantado para reconocer sus propios errores.
- Las diferencias en los resultados entre estudiantes con distintos niveles de conocimiento previo, dominio del idioma y necesidades de [[accessibility|accesibilidad]].
- El trabajo adicional que el sistema genera para el profesorado.
- Lo que ocurre cuando el sistema proporciona orientación incorrecta o inapropiada.

Y dé al profesorado y al estudiantado un control real sobre cómo funciona el sistema y qué ocurre con sus datos.

**Véase también**

- [[designing-educational-ai-software|¿Cuáles son las mejores prácticas y consejos para diseñar software educativo de IA eficaz?]]
- [[developing-ai-tutor|¿Cuáles son las buenas prácticas para desarrollar un tutor de IA eficaz?]]
- [[what-personalized-learning-means|¿Qué significa realmente el aprendizaje personalizado y cuándo ayuda?]]
- [[checking-whether-educational-ai-works|¿Cómo sabemos que una IA educativa funciona correctamente y no solo que puntúa bien?]]
- [[pedagogical-safety|Seguridad pedagógica y psicológica]]

## Si es administrador educativo o responsable de políticas

### Folleto para administradores educativos y responsables de políticas que toman decisiones sobre IA

**La versión breve.** Si todo el mundo en su institución usara IA el doble de veces el próximo año, ¿lo consideraría un éxito? Decida qué resultado del estudiantado quiere mejorar. Pruebe un piloto pequeño y compárelo con la ayuda que el estudiantado ya recibe.

**Si el estudiantado no está recibiendo ayuda, averigüe por qué.** Un chatbot disponible a medianoche podría ayudar a un estudiante que trabaja por las noches. Puede hacer muy poco por alguien que no reconoce que se está atrasando.

**Antes de adoptar, exigir o renovar una herramienta**

- **Compare formas de resolver el mismo problema.** ¿Qué compraría el mismo dinero en horas de tutoría, asesoría, materiales accesibles o tiempo del profesorado para mejorar cursos? Incluya la capacitación, el soporte técnico y el tiempo dedicado a corregir errores.
- **Pregunte qué mejoró y para quién.** Solicite una comparación con lo que el estudiantado hace ahora. Observe el aprendizaje posterior, la finalización y el acceso a ayuda. Averigüe quién dejó de usar el servicio y por qué.
- **Pruebe su política con decisiones reales.** Pregunte por separado al estudiantado, al profesorado y a los asesores si traducir instrucciones, revisar un borrador y generar una solución están permitidos. Si sus respuestas difieren, dé ejemplos y aclare quién decide.
- **Dé al estudiantado una forma de impugnar errores.** En [[ai-scoring-language-bias-physics|un estudio de 116 explicaciones de física]], los 11 enfoques automatizados tendían a subestimar la comprensión cuando el estudiantado se expresaba con menos claridad. Compruebe los errores entre grupos. Nombre a una persona que pueda revertir una decisión a tiempo para que importe.
- **Proteja el acceso y la privacidad.** Averigüe qué se guarda, quién puede verlo y qué ocurre cuando el estudiantado no puede pagar, no puede usar la interfaz o se niega a proporcionar información personal. Ofrezca otra forma de obtener la misma ayuda sin penalización ni una espera más larga.

**Acuerde una razón para cambiar de rumbo antes de empezar.** Por ejemplo: «Si obtenemos respuestas más rápidas pero menos estudiantes resuelven sus problemas antes de la fecha límite, restableceremos el personal vespertino». Dé al estudiantado voz en esa decisión.

### Suponga que dispone de \$100,000 adicionales para mejorar el éxito estudiantil.

¿En cuál de las siguientes opciones invertiría?

- Un asistente de IA para todo el campus.
- Tutores humanos adicionales.
- Un asistente de IA para los tutores existentes.
- Un servicio de detección de IA.
- Tiempo de descarga docente para rediseñar cursos con alta matrícula.
- Asesoría académica adicional.
- Un programa de desarrollo profesional para el profesorado.
- Ayuda financiera de emergencia para el estudiantado.

¿Qué información necesitaría para tomar esa decisión?

Ahora considere cómo su institución toma actualmente las decisiones sobre la compra de productos de IA.

¿Se están comparando las alternativas entre sí?

### «Necesitamos una estrategia de IA.»

Probablemente sí.

También podría considerar si sus estrategias actuales para mejorar el aprendizaje del estudiantado, la retención, la accesibilidad, la preparación para el mundo laboral y la eficacia del profesorado abordan adecuadamente las oportunidades y los problemas asociados a la IA.

Por ejemplo, si el estudiantado no aprovecha los servicios de tutoría existentes, ofrecer un tutor de IA disponible las 24 horas puede ayudar con las dificultades de horario.

Puede hacer mucho menos por estudiantes que no reconocen que tienen dificultades, se sienten avergonzados de pedir ayuda o no saben cómo formular una pregunta útil.

Ofrecer acceso a un recurso educativo y lograr que el estudiantado se beneficie de ese recurso son dos problemas distintos.

Véase [[help-seeking|Búsqueda de ayuda]] y [[student-support-and-success|Apoyo y éxito estudiantil]].

### Reconsidere cómo está desarrollando sus políticas de IA

Aquí hay una forma relativamente sencilla de evaluar la [[educational-policy-ai|política de IA]] de su institución.

Dé el mismo conjunto de escenarios a un grupo de estudiantes, docentes, asesores y administradores.

Por ejemplo, imagine que un estudiante hace cada una de las siguientes cosas.

- Usa IA para traducir las instrucciones de una tarea.
- Usa IA para generar un esquema para un ensayo.
- Usa IA para identificar errores gramaticales.
- Usa IA para reescribir varios párrafos.
- Usa IA para explicar por qué no funciona su programa de computadora.
- Usa IA para generar preguntas de práctica a partir de sus apuntes.
- Usa una herramienta de accesibilidad que incorpora [[generative-ai|IA generativa]].

Pida a los participantes que indiquen si cada actividad está permitida, prohibida, requiere declaración o depende de la tarea concreta.

Después compare sus respuestas.

Si las personas responsables de elaborar y aplicar la política no logran ponerse de acuerdo sobre cómo se aplica a situaciones comunes, quizá convenga reconsiderar qué tan razonable es esperar que el estudiantado la entienda.

### Sea especialmente prudente con las decisiones automatizadas que afectan al estudiantado

Las herramientas de IA pueden ayudar potencialmente con la calificación, la asesoría, la identificación de estudiantes con dificultades y la asignación de servicios de apoyo.

También pueden desfavorecer sistemáticamente a grupos concretos de estudiantes.

Por ejemplo, en un [[ai-scoring-language-bias-physics|estudio de 116 explicaciones escritas de conceptos de física]], los investigadores evaluaron 11 enfoques distintos de [[automated-assessment|puntuación automatizada]]. Todos tendían a subestimar la comprensión conceptual en explicaciones de menor calidad lingüística.

Curiosamente, también se han identificado problemas similares con evaluadores humanos.

Una puntuación global de exactitud o de concordancia puede ocultar diferencias muy importantes sobre quién recibe una evaluación inexacta.

Para cualquier uso de la IA con consecuencias, yo querría respuestas a algunas preguntas.

- ¿Quién es responsable de revisar las decisiones?
- ¿Cómo puede un estudiante cuestionar o apelar una decisión?
- ¿Con qué frecuencia se equivoca el sistema y con quién?
- ¿Qué información se recopila y se conserva?
- ¿Qué ocurre si el estudiantado no puede o prefiere no usar el sistema?
- ¿Qué ocurre si el proveedor cambia sus términos, modelos o precios?

### Algunas preguntas que hacer a los proveedores de IA

1. ¿Qué aprendió realmente el estudiantado como resultado de usar su producto?
2. ¿Cómo se midió ese aprendizaje?
3. ¿Qué hacía el estudiantado del grupo de comparación?
4. ¿Qué tan bien se desempeñó el estudiantado cuando no usaba su producto?
5. ¿Cuánto recordó varias semanas o meses después?
6. ¿Qué estudiantes se beneficiaron menos?
7. ¿Alguien independiente de su empresa ha replicado los hallazgos?
8. ¿Qué tiempo adicional del profesorado, capacitación, apoyo e infraestructura necesitaremos?
9. ¿Obtendríamos resultados similares usando algo considerablemente menos costoso?
10. ¿Qué evidencia le convencería de que su producto no es apropiado para nuestra institución?

Esa última pregunta puede ser especialmente interesante.

### Algo en lo que vale la pena invertir sin importar qué herramientas de IA compre

Dé al profesorado el tiempo, la asistencia y las oportunidades para trabajar con colegas y diseñadores instruccionales en mejorar sus cursos y sus evaluaciones.

Una inversión en la capacidad del profesorado para diseñar experiencias de aprendizaje eficaces, evaluar la evidencia y ejercer un juicio profesional puede seguir beneficiando al estudiantado mucho después de que expire su suscripción actual de IA.

**Véase también**

- [[institutional-ai-policy|¿Cómo redactamos e implantamos una política institucional sobre la IA?]]
- [[adopting-ai-options-and-issues|¿Qué opciones y problemas hay que considerar al adoptar herramientas de IA?]]
- [[governance|Gobernanza de la IA]]
- [[equity-in-ai-education|Equidad en la educación con IA]]
- [[should-we-use-ai-detectors|¿Deberíamos usar detectores de IA?]]

## Si investiga en educación

### Folleto para investigadores que estudian si la IA mejora el aprendizaje

**La versión breve.** ¿Podría el estudiantado entregar mejores trabajos, obtener calificaciones más altas e informar que aprendió más, todo mientras aprende menos? Incluya una tarea que muestre qué puede hacer el estudiantado con lo aprendido una semana o un mes después.

En [[generative-ai-guardrails-harm-learning|un experimento de matemáticas en secundaria]], el estudiantado que usó un chatbot de propósito general rindió mejor durante la práctica y peor en un examen sin asistencia que el estudiantado sin IA. En [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|dos lecciones de física universitaria]], el estudiantado que usó un tutor diseñado especialmente obtuvo ganancias inmediatas mayores que el estudiantado de una clase de aprendizaje activo. ¿Qué estudio nos dice si la IA funciona?

Ninguno responde esa pregunta en general. Me interesaría más *qué hicieron de manera diferente el estudiantado y los docentes* y cómo eso podría explicar los resultados.

**Preguntas que vale la pena resolver antes de recopilar datos**

- **¿Qué capacidad está estudiando?** Distinga hacer el trabajo de forma independiente, hacerlo bien con IA y reconocer cuándo cuestionar a la IA. Cada una exige una evaluación distinta.
- **¿Qué está comparando?** Si solo un grupo recibe práctica, pistas y oportunidades de revisar, está comparando dos enfoques instruccionales. Añada un grupo con apoyo similar si quiere aislar qué aporta la IA.
- **¿Qué ocurrió realmente?** Documente el modelo, las instrucciones, los materiales y la participación del profesorado. Examine cómo el estudiantado buscó ayuda, usó la retroalimentación o desestimó consejos. Dos estudiantes con acceso a la misma herramienta pueden haber tenido experiencias muy distintas.
- **¿Qué perduró?** Incluya una tarea desconocida y una comprobación diferida. Si la meta es la colaboración con IA, incluya situaciones en las que sus sugerencias sean verosímiles pero incorrectas.
- **¿De quién falta la experiencia?** Busque diferencias por conocimiento previo y acceso. Informe quién abandonó y cuán inciertas son las estimaciones. Proteja la privacidad al informar sobre grupos pequeños.

**Antes de enviar el artículo**, reemplace «la IA mejoró el aprendizaje» por una oración que nombre a quien aprende, la actividad, la comparación, qué mejoró, cuándo lo midió y qué ayuda estaba disponible.

### ¿Qué estaría justificado concluir de su estudio?

Suponga que encontró que el estudiantado que usa IA hizo todo lo siguiente.

- Completar una tarea más rápido.
- Producir trabajos de mayor calidad.
- Informar mayor satisfacción.
- Informar que aprendió más.
- Recibir calificaciones más altas en el curso.

¿Estaría justificado concluir que la IA mejoró el aprendizaje del estudiantado?

Posiblemente. Pero también podría obtener los cinco resultados en una situación en la que el estudiantado aprendiera menos.

Este es uno de los problemas metodológicos con más consecuencias en la [[research-methods-aied|investigación sobre IA en educación]].

### Reconsidere la variable dependiente

Considere las siguientes distinciones.

| Si le interesa… | Tenga cuidado con depender exclusivamente de… | Considere también medir… |
| --- | --- | --- |
| El aprendizaje | La calidad del trabajo asistido por IA | El desempeño independiente y la retención diferida |
| El [[critical-thinking|pensamiento crítico]] | Una escala de pensamiento crítico autoinformada | La evaluación de afirmaciones y evidencias desconocidas |
| La alfabetización en IA | La confianza al usar IA | La detección y corrección de errores plausibles de la IA |
| La metacognición | La mejora percibida | La exactitud de las predicciones sobre el propio desempeño |
| La implicación | Clics, mensajes y tiempo en la tarea | Explicaciones, revisiones, preguntas y razonamiento |
| [[ai-feedback-quality|La eficacia de la retroalimentación]] | La calidad de la retroalimentación generada | Cómo usa el estudiantado la retroalimentación y cómo se desempeña después |
| La [[creativity|creatividad]] | La calidad de un producto generado | La generación independiente de ideas y la diversidad de soluciones posteriores |
| El desarrollo del profesorado | La asistencia y la satisfacción | Los cambios en las [[pedagogy|prácticas de enseñanza]] y en la [[student-experience|experiencia del estudiantado]] |
| La equidad | El desempeño promedio | Las diferencias en beneficios, errores y acceso entre grupos |

Véase [[self-report-measures|Medidas de autoinforme]] y [[assessment-validity|Validez de la evaluación]].

### «¿La IA mejora el aprendizaje?»

¿Usar libros mejora el aprendizaje?

¿Trabajar con otra persona mejora el aprendizaje?

¿Usar internet mejora el aprendizaje?

Todas son preguntas potencialmente investigables, aunque quizá tenga dificultades para decidir qué hacer con las respuestas.

Un sistema de IA puede funcionar como libro de texto, clave de respuestas, tutor, paciente simulado, editor, colaborador, calculadora, motor de búsqueda, entrenador o alguien que le completa la tarea.

A veces dentro de la misma conversación.

Necesitamos mucha más especificidad sobre qué hacen las personas con la IA, qué habrían estado haciendo de otro modo y qué cambia como resultado.

### Preste más atención a la condición de comparación

Suponga que un tutor de IA ofrece al estudiantado práctica individualizada, retroalimentación inmediata, ejemplos resueltos, pistas y oportunidades de corregir sus errores.

El estudiantado del grupo de comparación escucha una clase magistral.

Si el grupo con IA se desempeña mejor, ¿qué parte de la diferencia es atribuible a la IA?

¿Qué ocurriría si ofreciera al grupo de comparación las mismas oportunidades de práctica, retroalimentación, ejemplos y pistas con materiales instruccionales convencionales?

Esta es una variación de un debate de décadas en la investigación sobre tecnología educativa acerca de las contribuciones relativas de los medios instruccionales y los métodos instruccionales.

La IA complica bastante ese debate, ya que puede participar dinámicamente en el método instruccional y modificarlo.

### Considere algunas perspectivas teóricas alternativas

Buena parte de la discusión sobre la IA parte del supuesto implícito de que el conocimiento es algo que puede transferirse de un sistema de procesamiento de información a otro.

Si el aprendizaje consistiera principalmente en recibir información exacta y con el formato adecuado, el problema educativo sería mucho más sencillo de lo que es.

Varias otras perspectivas sugieren preguntas de investigación distintas.

| Perspectiva teórica | Ejemplo de pregunta de investigación |
| --- | --- |
| [[constructivist|Constructivismo]] | ¿Cómo influye la asistencia de la IA en la construcción y revisión de sus propias explicaciones por parte de quien aprende? |
| [[sociocultural-learning|Aprendizaje sociocultural]] | ¿Cómo cambia la IA la participación, la formación guiada por expertos, el diálogo y las relaciones dentro de una comunidad de aprendizaje? |
| [[distributed-cognition|Cognición distribuida]] | ¿Qué capacidades emergen de la actividad combinada de personas, sistemas de IA y otros recursos? |
| [[embodied-learning|Aprendizaje encarnado]] | ¿Qué ocurre cuando la manipulación física, la percepción, la experimentación y la acción se sustituyen por explicaciones basadas en el lenguaje? |
| [[situated-learning|Aprendizaje situado]] | ¿Puede el estudiantado aplicar lo aprendido mediante actividades apoyadas por IA en las situaciones en que el conocimiento se necesita realmente? |
| [[self-determination-theory|Teoría de la autodeterminación]] | ¿En qué condiciones la IA apoya o socava la [[self-determination-theory|autonomía, la competencia y las relaciones]]? |
| [[activity-theory-aied|Teoría de la actividad]] | ¿Cómo cambia la introducción de la IA las metas, los roles, las reglas y la división del trabajo dentro de una actividad educativa? |

Por ejemplo, imagine que intenta enseñar a alguien a andar en bicicleta únicamente mediante una conversación con un tutor de IA sumamente conocedor.

Ahora considere cuánto de nuestra comprensión de conceptos más abstractos (fuerza, equilibrio, aceleración, límites, tasas de cambio, etc.) también podría implicar experiencias de actuar sobre el mundo e interactuar con él.

¿Cómo podría verse un tutor de IA diseñado desde una perspectiva encarnada o enactivista?

Quizá dedicaría mucho menos tiempo a generar explicaciones y mucho más a lograr que el estudiantado manipule objetos, haga predicciones, observe fenómenos, ponga a prueba ideas y reconsidere sus interpretaciones.

Son posibilidades teóricas y de diseño que me gustaría especialmente ver investigadas.

### Algunas preguntas de investigación a las que me gustaría que se prestara más atención

- ¿Qué ocurre cuando el estudiantado tiene acceso a la IA a lo largo de todo un programa de grado?
- ¿En qué se diferencian los estudiantes que desarrollan experiencia inicialmente sin IA de quienes la desarrollan con una asistencia extensa de IA?
- ¿Qué tipos de conocimiento y experiencia son necesarios para reconocer errores generados por IA?
- ¿Cuándo la [[cognitive-offloading|descarga cognitiva]] libera recursos para un pensamiento más sofisticado y cuándo interfiere con el desarrollo de la experiencia?
- ¿Cómo afecta la IA la disposición del estudiantado a persistir, buscar ayuda, tolerar la incertidumbre y revisar sus creencias?
- ¿Cómo afecta la interacción extensa con la IA a las interacciones del estudiantado con el profesorado y con otros estudiantes?
- ¿Puede la IA ayudar al profesorado a ser más eficaz incluso cuando la IA ya no está disponible?
- ¿Qué intervenciones relativamente económicas y no basadas en IA producen resultados educativos comparables o mejores?
- ¿Cómo podemos diseñar IA educativa que ayude a las personas a depender progresivamente menos de su asistencia?
- ¿Qué capacidades educativas se hacen posibles mediante una [[human-ai-collaboration|colaboración sostenida entre personas y IA]] que ninguna de las dos partes podría lograr por separado?

Esa última pregunta es especialmente importante. Medir el desempeño independiente es esencial cuando nos interesa el desarrollo de capacidades independientes. No capta todo lo que legítimamente podríamos querer que el estudiantado aprendiera sobre trabajar con otras personas y tecnologías.

Necesitamos buenas medidas de ambas cosas.

**Véase también**

- [[limitations-in-aied-research|Limitaciones de la investigación en AIEd]]
- [[research-gaps-aied|¿Cuáles son las lagunas notables en la literatura de investigación sobre la IA en la educación?]]
- [[evaluating-ai-interventions-methods|¿Qué medidas y métodos de investigación puede usar un docente para evaluar intervenciones relacionadas con la IA?]]
- [[reporting-interpreting-aied-research|¿Cuáles son las mejores prácticas para informar e interpretar la investigación sobre IA en educación?]]
- [[theories-and-frameworks|Teorías y marcos]]

## Algunas cosas que conviene tener en cuenta sobre la investigación en IA y educación

Tener miles de artículos de investigación sobre un tema no significa necesariamente que tengamos esa misma cantidad de piezas de evidencia independientes e igualmente fiables que respalden una conclusión concreta.

Algunos de estos artículos son experimentos, algunos son encuestas, algunos son revisiones de la literatura, algunos describen el desarrollo de nuevas tecnologías, algunos son artículos teóricos y algunos son preprints que aún no han pasado por revisión por pares.

Además, una cantidad considerable de la [[history-of-aied|investigación sobre IA en educación es anterior al lanzamiento de ChatGPT]].

Hay varias razones para ser prudente al interpretar hallazgos individuales.

- Muchos estudios involucran a un número relativamente pequeño de participantes en cursos o instituciones concretos.
- Muchos miden resultados relativamente de corto plazo.
- Algunos dependen en gran medida de las percepciones del estudiantado sobre su propio aprendizaje.
- Algunos comparan enfoques instruccionales sustancialmente distintos.
- Las herramientas de IA pueden cambiar mucho entre el momento en que se realiza un estudio y el momento en que se publica.
- El estudiantado que decide usar una tecnología concreta puede ya ser distinto de quien no la usa.
- Una mejora promedio puede ocultar diferencias sustanciales entre quién se beneficia y quién tiene dificultades.

Véase [[limitations-in-aied-research|Limitaciones de la investigación en AIEd]] para más información.

Yo sería especialmente prudente con generalizar a partir de un titular que indica que la IA mejora o perjudica el aprendizaje en cierto porcentaje.

Sin embargo, tampoco tenemos que esperar otros diez años para tomar decisiones educativas informadas.

Ya contamos con décadas de investigación sobre el aprendizaje, la memoria, la motivación, la retroalimentación, la práctica, el diseño instruccional, la interacción persona-computadora y el desarrollo de la experiencia que pueden ayudar a fundamentar esas decisiones.

La IA nos ofrece algunas formas nuevas e interesantes de aplicar, investigar y, de vez en cuando, reconsiderar esa investigación.

## Una última reflexión

Imagine que pudiera adquirir todos los productos de la educación de otra persona.

Podría tener todas sus tareas completadas, sus apuntes, sus trabajos de investigación, sus programas de computadora, sus [[technical-and-professional-writing|informes de laboratorio]], sus respuestas correctas a las preguntas de los exámenes, etc.

¿Tendría entonces su educación?

Obviamente, faltan algunas cosas bastante importantes.

Ahora imagine que tuviera acceso a alguien que pudiera darle explicaciones adicionales siempre que las necesitara, ayudarle a practicar cosas con las que tuviera dificultades, cuestionar sus supuestos, presentarle perspectivas alternativas, simular situaciones que podría encontrar en su carrera profesional y darle retroalimentación siempre que intentara algo nuevo.

¿Qué podría aprender que antes no podía?

La IA hace potencialmente que estos dos escenarios estén disponibles para muchas más personas.

**¿Cuáles de estas experiencias estamos diseñando nuestros sistemas educativos para fomentar, recompensar y hacer posibles?**

## Adónde ir después

Si desea explorar parte de la investigación que hay detrás de estas recomendaciones, podría empezar por lo siguiente.

- [[top-10-findings-ai-education-instructors|¿Cuáles son los 10 hallazgos principales de la investigación sobre IA en educación que el profesorado debería conocer?]]
- [[addressing-common-misconceptions-ai-education|¿Cómo podemos abordar las concepciones erróneas más comunes sobre la IA en educación?]]
- [[does-ai-help-students-learn|¿Usar IA ayuda de verdad a que mi estudiantado aprenda?]]
- [[what-not-to-do-ai-education|¿Qué deberían evitar hacer los educadores con la IA?]]
- [[making-ai-better-at-supporting-learning|¿Cómo podemos hacer que la IA apoye mejor el aprendizaje en nuestra propia materia?]]
- [[interpreting-and-applying-aied-research|Interpretar y aplicar la investigación en AIEd]]
