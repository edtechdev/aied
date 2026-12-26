---
title: Neurodiversidad
created: "2026-09-28T20:10:38-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
translation_of: concepts/neurodiversity
source_updated: "2026-12-22T09:10:35-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-08"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Neurodiversidad** — el encuadre que sostiene que las diferencias neurológicas como el autismo, el TDAH, la dislexia y la dispraxia son variaciones naturales de la [[cognitive-psychology|cognición humana]] y no déficits que haya que corregir. En educación, un enfoque afirmativo de la neurodiversidad diseña entornos de aprendizaje que acomodan y aprovechan estas diferencias en lugar de forzar la conformidad con una única norma cognitiva.

## Preguntas para reflexionar

- La neurodiversidad es la visión de que las diferencias neurológicas son variaciones naturales y no déficits que arreglar. ¿Cómo cambia ese giro de encuadre lo que debería significar «ayudar» a un estudiante con autismo, TDAH o dislexia en su propio contexto?
- Piense en una herramienta de IA generativa que produce respuestas largas y cargadas de texto. ¿A qué [[learners|estudiantes neurodivergentes]] podría ayudar y a cuáles podría perjudicar, y se le ocurren decisiones de diseño que inclinarían la balanza en uno u otro sentido?
- La IA que reduce la [[cognitive-load-theory|carga cognitiva]] puede apoyar a quienes tienen dificultades con la función ejecutiva o con las expectativas sociales, pero la IA que fomenta la dependencia puede socavarlos. ¿Dónde traza la línea entre apoyo y dependencia excesiva para un estudiante concreto?
- Las herramientas de IA que dan por supuesto un estilo de comunicación dominante pueden recapitular brechas de equidad. ¿Recuerda alguna ocasión en que una herramienta o un aula «de talla única» diera por supuesto que todo el mundo aprende igual, y qué pasó por alto?
- ¿Cómo podría el neurotipo de un estudiante cambiar la forma en que se interpretan sus señales conductuales en la analítica del aprendizaje? ¿Qué riesgo surge cuando la IA lee la [[student-engagement|implicación]] o la dificultad sin saber cómo funciona un cerebro concreto?
- La evidencia más sólida respalda un cambio de diseño general que ayudó a todos y cerró una brecha, no una herramienta creada para un diagnóstico. ¿Por qué los cambios universales podrían superar a los condicionados por diagnóstico, y qué implica eso sobre cómo gastaría un presupuesto limitado de accesibilidad?

## Introducción

El paradigma de la neurodiversidad desplaza el objetivo del trabajo de [[special-education|educación especial]] y [[accessibility|accesibilidad]] de «arreglar a quien aprende» a «adaptar el entorno». Se solapa con el [[universal-design-for-learning|diseño universal para el aprendizaje]] y el [[inclusive-learning|aprendizaje inclusivo]], pero hace hincapié en afirmar la identidad y en un diseño basado en fortalezas más que en la acomodación como compensación.

En la era de la IA este encuadre se convierte en una prueba de diseño y no en un eslogan. La [[generative-ai|IA generativa]] ofrece una promesa real para quienes aprenden de forma neurodivergente —medios alternativos de implicación, representación y expresión, apoyo a la función ejecutiva y menor carga extrínseca— y también un riesgo real, ya que las herramientas que dan por supuesto un estilo de comunicación dominante, condicionan el apoyo a un diagnóstico formal o fomentan la dependencia pueden perjudicar precisamente a quienes dicen servir. La evidencia se mapea categoría por categoría, incluido dónde se agota.

## Qué cubre la investigación

Dos revisiones definen la forma del campo, y ambas describen fragmentación y no consolidación.

[[assistive-tech-neurodivergent-higher-ed-review-2026|Una revisión de alcance PRISMA-ScR (Rempel et al., 2026)]] buscó en cinco bases de datos y en una década de publicaciones (2015–2025), filtrando 766 registros hasta 40 estudios empíricos sobre tecnologías digitales de asistencia para estudiantes neurodivergentes en la [[higher-ed|educación superior]]. El campo se ha reorganizado en torno a la [[generative-ai|IA generativa]] —15 de los 40 estudios—, con los formatos inmersivos en segundo lugar, con 11. Su crítica central es una crítica de diseño: la acomodación individual y las herramientas específicas por neurotipo organizadas en torno a un diagnóstico formal no pueden abordar diferencias funcionales que atraviesan los neurotipos, por lo que recomienda el diseño universal y el desarrollo participativo. También señala que las herramientas más inmersivas son las menos escalables.

- **Las aulas de primaria muestran la misma concentración.** Una revisión de alcance sobre tecnología educativa para aulas de [[k-12|primaria]] neuroinclusivas (3.340 registros examinados, 93 estudios) encontró evidencia concentrada en estudiantes autistas y en apoyo académico y cognitivo individualizado, con los resultados sociales, comunicativos y de interacción entre pares desatendidos y el valor educativo validado principalmente por investigadores y no por quienes usan las aulas ([[gibson-neuro-inclusive-edtech-scoping-2026|Gibson, Tervola y Goodacre (2026)]]).

[[dabaghi-ai-dyslexia-education-review-2026|La revisión interdisciplinar de la IA para la dislexia (Dabaghi, D'Urso y Sciarrone, 2026)]] cubre 2018–2024 con 72 estudios y encuentra que la IA se usa para la detección, el apoyo asistencial y la [[personalized-learning|personalización]], con esas líneas evolucionando en paralelo en lugar de integrarse, y el campo impulsado más por la oportunidad tecnológica que por una teoría educativa consolidada. Su investigación sobre detección ([[sensor-and-gaze-analytics|EEG]], seguimiento ocular, modelos de [[machine-learning|aprendizaje automático]]) muestra potencial diagnóstico para la intervención temprana, pero a menudo necesita equipo especializado y condiciones controladas, lo que limita su uso en aulas ordinarias. Esa es la prueba práctica que esta línea entera no deja de suspender: el apoyo tiene que estar integrado en el curso que el estudiante está cursando de verdad.

Un estudio primario observa el uso mismo en lugar de encuestarlo después. [[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff, Dommett y Compton (2027)]] pidieron a 24 estudiantes, 12 neurodivergentes y 12 neurotípicos, que resumieran fuentes en Microsoft Copilot y narraran una repetición de su propia sesión. Ambos grupos resumieron, citaron fuentes, reformularon y comprobaron; los motivos difirieron. Las personas neurodivergentes nombraron sus necesidades de procesamiento, usaron la herramienta para conservar energía y gestionar demandas ejecutivas, la describieron como un [[scaffolding|andamiaje]] para el trabajo académico y algunas humanizaron la interacción, mientras que los relatos neurotípicos se apoyaban en la rapidez y la comodidad.

## Autismo y TDAH en el aula

[[neurodivergent-computing-students|Una encuesta con 24 estudiantes de informática neurodivergentes (autistas o con TDAH) y 20 pares neurotípicos]], con cuatro entrevistas en profundidad, encontró una incomodidad significativa con tareas que carecen de estructura clara o conllevan expectativas ambiguas, y que las mismas estructuras que favorecen a quienes aprenden de forma neurotípica en el [[active-learning|aprendizaje activo]] colaborativo pueden excluir a sus pares neurodivergentes. Los autores lo presentan como preliminar y entre los primeros estudios que sitúan en el centro las voces neurodivergentes en la [[cs-education|enseñanza de la informática]], lo que también es una medida de qué poca evidencia existe.

[[adhd-video-segmentation-computing-education|El estudio de segmentación de vídeo (Pimenova, Begel y colegas, 2026)]] es el resultado único más sólido de la evidencia. Tratar los [[video-education|vídeos instruccionales]] como un problema de procesamiento a posteriori —segmentándolos en fragmentos de una sola instrucción con pausas fijas para reducir la carga extrínseca— mejoró el rendimiento de todo el mundo en un diseño intrasujeto (17 con TDAH, 10 sin TDAH), y los errores y las dudas de los participantes con TDAH bajaron hasta la paridad con sus pares sin TDAH. Un cambio igualador que no necesita diagnóstico, ni declaración, ni herramienta aparte es la demostración disponible más limpia del [[universal-design-for-learning|diseño universal para el aprendizaje]] mediante la transformación automatizada del contenido.

## Dificultades específicas de aprendizaje, dislexia y descarga cognitiva

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]] agruparon 29 estudios (cuasi)experimentales sobre intervenciones basadas en IA para el estudiantado con discapacidad y encontraron un efecto global positivo medio (g de Hedges = 0,588; IC del 95% [0,349, 0,826]) en 239 tamaños del efecto de 41 muestras independientes. Dos detalles importan más que el titular. El primero es que el efecto varía según la categoría de discapacidad: el estudiantado con dificultades específicas de aprendizaje, con discapacidad intelectual y del desarrollo o sordo mostró un efecto mayor (g = 0,952) que el estudiantado con trastorno del espectro autista (g = 0,368), aunque los autores informan de que la diferencia no es estadísticamente significativa. El segundo es el sesgo de publicación: la prueba de Egger fue significativa (β = 2,837; p < 0,001) y el método de recorte y relleno redujo la estimación agrupada a g = 0,2694, todavía positiva. «Estudiantado neurodivergente» no es una única población, y un efecto agrupado entre categorías no es una promesa para ninguna de ellas.

El lado del riesgo tiene su propia literatura. [[seung-basham-cognitive-offloading-swld-2026|Seung y Basham (2026)]] sostienen que la IA generativa ha convertido la descarga cognitiva de una ayuda de estudio periférica en una delegación de procesos cognitivos de orden superior, con implicaciones especialmente importantes para el estudiantado con dificultades de aprendizaje: quienes tienen más probabilidades de que se les ofrezca el atajo y menos de beneficiarse de él si el proceso delegado era el objetivo de la tarea.

## Función ejecutiva y dependencia

[[genai-reliance-executive-functioning-2026|Klarin, Hoff y Daukantaitė (2026)]] definen la dependencia de forma estricta —preferir la IA generativa al propio esfuerzo o al apoyo del [[teacher-role|profesorado]], más la dificultad para iniciar el trabajo escolar sin ella— y la ponen a prueba en dos muestras comunitarias suecas de adolescentes (849 estudiantes de secundaria baja, n analítico = 735, y 898 de secundaria alta, n analítico = 839). Las dificultades de función ejecutiva atravesaban la [[technology-acceptance-model|utilidad percibida]] y el uso habitual hasta llegar a la dependencia en ambas muestras, con efectos indirectos pequeños (β = 0,10; IC del 95% [0,06, 0,14] en la muestra de secundaria baja; β = 0,08; IC del 95% [0,04, 0,12] en la de secundaria alta). La lectura práctica: el estudiantado que más necesita apoyo para iniciar es aquel para quien una herramienta cómoda se convierte más fácilmente en la ruta por defecto en lugar de una opción, y los tamaños del efecto aquí son lo bastante pequeños como para que esto sea una preocupación de diseño y no un diagnóstico.

El andamiaje de GenAI construido en torno a indicaciones reflexivas puede elevar los autoinformes del estudiantado sobre planificación y monitoreo. En un despliegue de dos semanas con 22 estudiantes universitarios con TDAH, [[zhu-metaplan-genai-metacognitive-adhd-2026|Zhu et al. (2026)]] hallaron ganancias autoinformadas en conocimiento y regulación metacognitivos, y los estudiantes describieron adaptar los primeros pasos sugeridos en lugar de seguirlos.

## Advertencias de diseño

El estudiantado de posgrado neurodivergente puede tratar a un mentor de IA como un complemento relacional, no como un sustituto, y la confianza depende del tema. [[syharat-supplement-not-substitute-relational-experiences-2026|Syharat y Zaghi (2026)]] entrevistaron a 17 estudiantes de una universidad pública R1 después de una única sesión de un Mentor Virtual basado en ChatGPT, mediante análisis temático reflexivo. Las personas participantes valoraron la calidez y el apoyo a la autorregulación que no plantearían a un asesor, pero algunas encontraron la herramienta mecánica, verbosa e incapaz de aportar experiencia vivida; la mentalidad previa moldeó la franqueza. El estudio es de una sesión, una configuración y una muestra pequeña, así que la durabilidad y el daño quedan sin probar.

- **La calidez humana y la personalización forman parte del encargo de diseño.** En un estudio cualitativo con 18 estudiantes de grado que usaban una herramienta de retroalimentación de presentaciones con IA, el estudiantado neurodivergente pidió con más frecuencia calidez humana y opciones visuales personalizables, mientras que ambos grupos querían que el sistema explicara lo que detectaba ([[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson et al., 2026]]). El estudio es pequeño y basado en autoidentificación, así que tómese como una señal de diseño y no como una estimación poblacional.
- **El apoyo condicionado por diagnóstico excluye a quienes no nombra.** La crítica de la [[meta-analysis-systematic-review|revisión de alcance]] se aplica directamente a cómo se despliegan las funciones de IA: si una función se desbloquea con una carta de adaptación, quienes tienen diferencias funcionales pero ningún diagnóstico nunca la ven.
- **Los procesos basados en detectores pueden disuadir del uso legítimo de las adaptaciones.** Cuando una tecnología lingüística funciona como una adaptación eficaz para quien aprende de forma neurodivergente, una prohibición general o un proceso basado en detectores que disuada de su uso legítimo plantea consideraciones de igualdad: el caso de mala conducta anulado que documenta la literatura sobre la [[ai-detection|detección]] implicaba a un estudiante de un programa de apoyo al espectro autista ([[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]]).
- **Las herramientas pueden excluir epistémicamente, no solo funcionar mal.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]] sostiene que los datos de entrenamiento anglófonos y centrados en Occidente marginan formas de conocer no hegemónicas, y sitúa la situación de quienes aprenden con discapacidad en el centro de esa crítica: una advertencia de que la IA «inclusiva» puede seguir codificando qué conocimiento cuenta.
- **Las señales conductuales las leen sistemas que no conocen a quien aprende.** La interpretación de la [[student-engagement|implicación]], la dificultad o la atención en la [[learning-analytics|analítica del aprendizaje]] y el [[student-modeling|modelado del estudiante]] da por supuesto un patrón normativo de respuesta; véase [[differential-effects-across-learner-groups|Efectos diferenciales entre grupos de aprendices]] para la evidencia sobre la equidad de ese supuesto.
- **La dependencia es un resultado del diseño, no un fallo de quien aprende.** Dada la ruta hacia la dependencia descrita arriba, la pregunta que hay que hacer a cualquier función de IA es si sustituye el proceso de orden superior que la tarea existe para construir: el punto que Seung y Basham plantean para las dificultades de aprendizaje.

## Implicaciones para la práctica

Quienes diseñan la instrucción pueden hacer que el apoyo sea una característica general del curso en lugar de algo que se desbloquea con una carta de diagnóstico. La segmentación, la estructura clara y los roles explícitos llegan a quienes los necesitan sin exigir que revelen su situación.

El profesorado puede revisar primero el vídeo y segmentarlo en fragmentos de una sola instrucción con pausas. El mismo cambio cerró la brecha: los errores de los participantes con TDAH bajaron al nivel de sus pares y todo el estudiantado se benefició.

Quienes forman al profesorado pueden informar al personal sobre la diferencia entre un apoyo y un sustituto. La dependencia crece desde la dificultad de función ejecutiva a través de la comodidad, así que una herramienta que inicia el trabajo escolar también puede convertirse en la ruta por defecto.

Quienes diseñan evaluaciones pueden revisar los procesos basados en detectores por las adaptaciones legítimas que disuaden. Una prohibición general puede penalizar precisamente el uso asistivo que se le había concedido a un estudiante neurodivergente.

Quienes administran pueden auditar si la analítica interpreta la implicación y la dificultad frente a un único patrón normativo. La analítica puede codificar un supuesto normativo sobre cómo debería responder quien aprende, lo cual es una pregunta de equidad antes que personal.

Quienes investigan pueden implicar a estudiantes neurodivergentes en el diseño de las funciones que dicen servirles. Las revisiones convergen en el desarrollo participativo, ya que la validez en el aula ha sido juzgada sobre todo por el equipo investigador.

## Dónde la evidencia es escasa

- **Casi todo aquí es de un solo grupo.** El metaanálisis sobre discapacidad no tiene comparador neurotípico, así que establece que las intervenciones ayudaron, no que ayudaran de forma distinta a este grupo.
- **Las muestras son pequeñas.** Veinticuatro estudiantes y cuatro entrevistas en el estudio sobre informática; 17 y 10 en el estudio de vídeo sobre TDAH; 72 estudios en la revisión sobre dislexia con las líneas todavía sin acoplar.
- **Los límites entre categorías difieren entre estudios,** por lo que la comparación entre estudios del «mismo» neurotipo es limitada, y las diferencias entre categorías del metaanálisis se informan como no significativas.
- **Los propios revisores del campo lo describen como impulsado por la tecnología,** lo que significa que la evidencia sobre intervenciones es escasa justo donde la orientación de diseño es más sólida.

- **Ya existe un estudio con comparador para el uso de IA generativa.** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji et al. (2026)]] encuestaron a 477 estudiantes universitarios y de posgrado japoneses con y sin trastornos del neurodesarrollo y no encontraron diferencias significativas entre los grupos en el uso semanal, las habilidades autovaloradas, los beneficios percibidos o las necesidades de apoyo. Solo las interacciones por voz e imagen se situaron ligeramente más altas en el grupo con trastorno del desarrollo, así que la brecha de un solo grupo descrita arriba ya cuenta con un comparador directo.

**La postura de enseñanza puede ser el objetivo de diseño.** Un pequeño estudio con 21 adultos jóvenes, 10 de ellos con discapacidades intelectuales y del desarrollo, encontró que los participantes neurodivergentes trataban un robot impulsado por [[llm|LLM]] como un compañero al que podían enseñar ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Le daban más retroalimentación y más orientación ambiental que los participantes neurotípicos. El estudio se hizo en un hogar simulado, no en un aula, pero sugiere que la [[agency|agencia]], y no solo el apoyo a la tarea, forma parte del diseño para estudiantes neurodivergentes.

## Conexiones

La neurodiversidad conecta con la [[special-education|educación especial]], el [[inclusive-learning|aprendizaje inclusivo]], el [[universal-design-for-learning|diseño universal para el aprendizaje]] y la [[equity-in-ai-education|equidad en la educación con IA]]. Informa tanto de cómo se despliega la IA para la [[student-experience|experiencia del estudiantado]] como de cómo se diseñan las [[assessment|evaluaciones]] y los programas de alfabetización para ser justos ante la variabilidad cognitiva. Para ver cómo estos hallazgos se sitúan junto a otros grupos de aprendices —lengua, género, nivel socioeconómico, geografía—, véase [[differential-effects-across-learner-groups|Efectos diferenciales entre grupos de aprendices]].

[[deep-adhd-ai-cognitive-emotional-ethical-2026|La revisión de Deep, Ghosh y Natoli]] de 28 estudios sobre IA para estudiantes universitarios con TDAH ordena la evidencia en apoyo, predicción y ética. La predicción es la parte más débil: un modelo pupilométrico alcanzó un AUROC de 0,856, mientras que un clasificador SVM alcanzó una precisión de entre el 66,1 y el 68,8 por ciento, por debajo de la utilidad clínica. El dilema de la función ejecutiva es el núcleo ético: una herramienta que compensa una demanda también puede absorber la práctica que habría construido la capacidad ([[executive-function|función ejecutiva]]).

## Concepciones erróneas

- **«La investigación sobre neurodiversidad es un rincón minoritario de la [[ai-education|IAED]].»** El campo se ha **reorganizado en torno a la [[generative-ai|IA generativa]] —15 de los 40 estudios—**, con los formatos inmersivos en segundo lugar, con 11. La literatura se movió con la tecnología en lugar de acumularse en torno a preguntas estables.
- **«Más IA para la dislexia significa mejor apoyo.»** [[dabaghi-ai-dyslexia-education-review-2026|La revisión interdisciplinar de la IA para la dislexia (Dabaghi, D'Urso y Sciarrone, 2026)]] abarca **72 estudios entre 2018 y 2024** y encuentra la IA usada en una amplia gama de propósitos. La amplitud de aplicación no es evidencia de eficacia para ninguno de ellos.
- **«Las adaptaciones son el marco adecuado para quien aprende de forma neurodivergente.»** [[neurodivergent-computing-students|Una encuesta a 24 estudiantes de informática neurodivergentes y 20 pares neurotípicos]] con cuatro entrevistas en profundidad encontró necesidades que son **requisitos generales de diseño** —tareas estructuradas, equipos pequeños y estables, roles explícitos— y no ajustes individuales concedidos tras un diagnóstico.
