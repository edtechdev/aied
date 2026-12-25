---
title: "Sesgo de automatización"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
contributors: [editor]
translation_of: concepts/automation-bias
source_updated: "2026-12-22T09:10:35-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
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
    date: "2026-11-04"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Sesgo de automatización** — un patrón por el cual las personas confían en una recomendación automatizada más que en su propio juicio y no la comprueban contra la evidencia disponible. Se refiere al lado humano de las decisiones automatizadas, especialmente cuando se espera que alguien revise el resultado.

> **Síntesis:** El sesgo de automatización es el modo de fallo humano que hace que una decisión asistida por IA resulte errónea incluso cuando el sistema acierta. Las personas aceptan una recomendación automatizada que habrían cuestionado si hubieran llegado por sí mismas a la misma conclusión, y dejan de buscar la evidencia que la habría contradicho. En educación, los juicios decisivos ya están automatizados en varios puntos —puntuaciones, alertas de preparación, veredictos de supervisión, etiquetas de verdad de referencia, pistas—, así que el sesgo se adhiere a quien firma la salida. Es menos un rasgo de personalidad que una propiedad de un flujo de trabajo: aparece donde la verificación es opcional, donde la salida es fluida y donde quien comprueba paga un precio por dudar.

## Preguntas para reflexionar

- Cuando un docente anula la decisión de un algoritmo, esa anulación suele ser la comprobación. ¿Qué ocurre con esa comprobación cuando el docente cree que el algoritmo está mejor informado que él?
- Son posibles dos fallos: aceptar una recomendación errónea y rechazar una correcta. ¿Cuál detecta el proceso de su institución y cuál recompensa?
- Si un panel marca a un estudiante como en riesgo, ¿qué tendría que saber para discrepar de esa marca, y de dónde vendría ese conocimiento?
- La [[trust-calibration|investigación sobre la confianza]] predice que quienes dudan de sí mismos son los que más se apoyan en las máquinas. ¿Qué significa que la evidencia encuentre lo contrario entre el estudiantado?
- ¿De quién es el juicio que se desplaza cuando una IA escribe la [[feedback|retroalimentación]], fija la calificación o redacta la intervención, y la [[human-in-the-loop-ai|persona en el bucle]] tiene una oportunidad real de intervenir o solo una formal?

## Introducción

El estudiantado y el [[teacher-role|profesorado]] ya trabajan junto a sistemas que producen juicios: calificadores de ensayos, [[visualization|paneles]] de implicación, detectores de supervisión de exámenes, modelos de anotación que fabrican etiquetas, pistas de tutoría. Cada una de esas salidas llega a una persona que debe decidir si la acepta, y el sesgo de automatización nombra el fallo previsible de esa persona al comprobar. El sesgo de automatización pertenece al lado humano del problema. El sesgo dentro de un modelo —datos de entrenamiento sesgados, tasas de error desiguales entre grupos— está documentado en la [[bias-mitigation|mitigación de sesgos]]. La pregunta aquí es qué ocurre después de que el modelo ha hablado.

El concepto importa en educación porque las personas en el bucle rara vez son especialistas. Un docente que decide si confiar en una recomendación algorítmica sobre un estudiante es un experto de dominio con otros treinta estudiantes en el aula y sin rastro de auditoría. A un evaluador al que se muestra una puntuación automática antes de juzgar un ensayo se le pide que discrepe de un número que no tiene historia visible. El sesgo de automatización es lo que hace difíciles esas posiciones, y es la razón de que «una persona revisa la salida» sea un salvaguarda más débil de lo que suena.

## Qué es el sesgo y qué no es

La literatura separa dos errores. La **omisión** es no advertir que el sistema automatizado no hizo nada cuando debería haber actuado, o que dejó pasar un caso que debía detectar.

La **comisión** es aceptar una acción o un juicio que el sistema produjo erróneamente. La versión educativa es la conocida: el ensayo bien puntuado que nadie releyó, el estudiante marcado con el que nadie habló, la pista seguida sin comprobación.

Hay tres conceptos vecinos fáciles de confundir con él, y la literatura los mantiene separados:

- La [[trust-calibration|calibración de la confianza]] es el estado de la dependencia de una persona en relación con la fiabilidad real del sistema. El sesgo de automatización es el error específico que habilita una mala calibración, y ambos se miden de forma distinta.
- La [[cognitive-offloading|descarga cognitiva]] es delegar trabajo mental en una herramienta. La descarga puede ser sensata; el sesgo de automatización es lo que ocurre cuando la delegación escapa a la revisión.
- El sesgo del lado del modelo es una propiedad del sistema. El sesgo de automatización es una propiedad de la interacción, y sigue estando disponible incluso cuando el modelo es perfectamente exacto.
- **La sustitución de encuadre** ocurre antes de que exista cualquier recomendación: la interpretación de un modelo se convierte en el encuadre inicial del problema por parte de quien aprende. Estudiantes de medicina describieron adoptar un diagnóstico diferencial de un LLM en lugar del propio y luego presentarlo con confianza más allá de su comprensión ([[mason-framing-substitution-proxy-confidence-medical-2026|Mason et al., 2026]]).

La disonancia que lo hace vívido es que el sesgo de automatización no necesita ningún error de la máquina. La [[geoscience-field-learning-genai-2026|revisión de IA generativa en ciencias de la Tierra]] aplicada al aprendizaje de campo construye tres mecanismos sobre el anclaje, el sesgo de confirmación y el sesgo de automatización —preestructuración atencional, anclaje interpretativo y transferencia de autoridad— y afirma sin rodeos que ninguno requiere que la salida sea falsa.

## Por qué las decisiones educativas están expuestas

Cinco puntos concentran la mayor parte del riesgo, y cada uno tiene a una persona distinta que firma:

1. **Puntuación y retroalimentación.** Los [[automated-assessment|calificadores automáticos]] y los analizadores de escritura producen un número o un comentario que una persona puede aceptar sin releer el trabajo.
2. **Analítica y alerta temprana.** Los [[learning-analytics|paneles de analítica]] infieren participación y riesgo a partir de datos de clics y de entregas, y luego presentan la inferencia como una marca. Los [[recommender-systems-and-learning-paths|sistemas de recomendación]] van más lejos y ordenan lo que el estudiantado debería hacer después.
3. **Supervisión de exámenes y detección de conductas indebidas.** Los [[remote-proctoring|sistemas de supervisión remota]] y las [[ai-detection|herramientas de detección]] suscitan una sospecha que una persona resuelve, a menudo bajo presión de tiempo.
4. **La propia verdad de referencia.** Cuando los modelos anotan las etiquetas que la investigación trata después como verdad, el sesgo entra en el aparato de [[educational-measurement|medición]].
5. **Asistencia dirigida a quien aprende.** Las [[intelligent-tutoring|pistas]], las explicaciones y los borradores invitan al estudiantado a aceptar una versión del material en lugar de construir la suya.

## Qué muestra la evidencia

### Docentes que se pliegan a puntuaciones y recomendaciones

La formulación más clara del mecanismo está en el trabajo dirigido al profesorado. [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe et al. (2026)]] describen sistemas diagnósticos que ven el rendimiento y el tiempo de finalización mientras la [[motivation|motivación]], la historia de aprendizaje y la dinámica del aula les permanecen invisibles, y advierten de que el sesgo de automatización puede empujar al profesorado a plegarse a recomendaciones construidas sobre esa porción tan delgada. Su remedio no es una puntuación mejor, sino una postura distinta: donde la explicación es débil, el profesorado debe apoyarse más en su propia observación de cómo se comporta el estudiantado mientras usa la IA.

La brecha más aguda está en el punto de juicio. [[human-in-the-loop-ai-scoring-national-assessment-2026|El estudio de calificación de la evaluación nacional (2026)]] hace que los evaluadores revisen puntuaciones automáticas, y sus autores nombran directamente el mecanismo no probado: no se ha medido si los evaluadores a quienes se muestran puntuaciones de IA antes de juzgar quedan anclados por ellas o se pliegan a ellas, y proponen como siguiente paso experimentos con evaluadores cegados frente a no cegados. La afirmación de «persona en el bucle» de ese diseño es, por tanto, un supuesto y no un hallazgo, y además es la versión buena del diseño.

Un experimento de supervisión de seguridad aporta ahora la medición en un contexto adyacente. A lo largo de 416 evaluadores y 3.957 ítems, presentar candidatos del modelo antes de la respuesta humana redujo la exactitud de los evaluadores en los ítems que el modelo erraba del 36,7% al 20,6%, mientras que la exactitud aumentó 7,3 puntos en los ítems que el modelo acertaba ([[shi-human-ai-complementarity-safety-2026|Shi et al., 2026]]). Los evaluadores se volvieron más exactos en conjunto y menos capaces de detectar los errores que debían detectar, que es el sesgo operando como sospechaban los autores del estudio de evaluación nacional: la respuesta de la máquina fija el marco y la persona se ajusta dentro de él.

Una versión dirigida al profesorado se ha aplicado ahora sobre contenidos y no sobre puntuaciones. [[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] pidieron a 303 docentes de primaria que revisaran doce respuestas de IA que contenían errores plantados; el 49,2% no señaló ninguno, y d′ = 0,287 frente a c = 1,105 describe más una omisión que una ceguera.

### Paneles de analítica y la afirmación de la persona en el bucle

[[in-the-loop-educational-ai-learning-sciences-2026|La revisión de ciencias del aprendizaje sobre IA educativa en el bucle (2026)]] da al patrón su forma general: los paneles infieren participación a partir de clics, la [[writing-education|retroalimentación de escritura]] automatizada privilegia los rasgos superficiales sobre la argumentación, y los semáforos de alerta temprana preinterpretan las trayectorias. El sesgo de automatización agrava cada uno de ellos, y la revisión trata la [[trust|confianza]] como un resultado sociotécnico moldeado por la transparencia, la competencia percibida y un derecho sustantivo a anular la decisión, y no como una actitud estable.

Dos diseños se lo toman en serio. [[factria-responsible-institutional-analytics-2026|FACTRIA (2026)]] mantiene a una persona en el bucle negándose a recomendar: en un estudio de pensamiento en voz alta con once [[stakeholders|partes interesadas]] que leyeron cuatro casos reales de analítica, codificado con un kappa de Cohen de 0,76, el [[conversational-ai|chatbot]] apoyaba la interpretación y se abstenía explícitamente de tomar decisiones, y sus autores señalan el sesgo de automatización y la aceptación acrítica como riesgos residuales. [[ludia-udl-ai-thought-partner-2026|LUDIA (2026)]] hace pasar cada salida por un educador y luego admite que el salvaguarda es más débil de lo que parece, porque el educador con más probabilidad de aceptar una sugerencia pobre es justamente quien confía en que LUDIA entiende el [[universal-design-for-learning|diseño universal para el aprendizaje]].

El punto conceptual que ata ambas cosas proviene de [[extended-minds-coupling-flexibility-2026|la explicación de las mentes extendidas basada en el acoplamiento y la flexibilidad (2026)]]: una oportunidad meramente formal de aceptar o rechazar no sitúa a la persona dentro de la producción del juicio si el sesgo de automatización la derrota. La supervisión exige una oportunidad sustantiva de intervenir, y un botón de rechazo que nadie pulsa no es supervisión.

### Verdad de referencia y anotación con LLM

El concepto llega a la canalización de la investigación a través de la anotación. [[ground-truth-reliability-aied|El análisis de fiabilidad de la verdad de referencia (2026)]] enumera los riesgos de usar LLM como anotadores: confiar en exceso en la salida sin verificarla, la validación circular en la que un modelo evalúa su propia salida y la degradación silenciosa en la que las etiquetas se mantienen engañosamente consistentes mientras se desvían hacia el error. Aquí el sesgo de automatización contamina el estándar de referencia contra el que se puntúa toda medición posterior.

### Estudiantes y autoridad epistémica

Para el estudiantado, el mecanismo tiene que ver con a quién se le atribuye el pensamiento. [[polished-artifacts-fragile-engagement-2026|El análisis CSCL de los artefactos pulidos (2026)]] fundamenta su vertiente sociocognitiva en el sesgo de automatización —atribuir a la IA una competencia epistémica mayor de la que la situación justifica— y la empareja con una segunda vertiente en la que los productos externos pulidos inducen cierre. [[page-cognitive-partnership-cycle-human-ai-2026|El ciclo de asociación cognitiva (2026)]] incluye el sesgo de automatización entre cuatro modos de fallo que permiten que la iteración sustituya al pensamiento, junto con la [[cognitive-offloading|descarga]], la ilusión de comprensión y la amplificación recursiva del error. [[eight-mode-ai-engagement-typology-2026|La tipología de implicación (2026)]] lo trata como uno de ocho modos: preguntar al modelo qué dice la literatura es una jugada de Oráculo cuyo riesgo característico es aceptar la respuesta.

Dos trabajos sostienen que el contrapeso es una disposición y no una regla. [[assessing-student-drive-framework-2025|El marco Drive (2025)]] propone la [[agency|agencia humana]] activa como salvaguarda cognitiva frente al sesgo de automatización y [[deskilling|la atrofia de habilidades]] que sigue a la descarga. [[sun-llm-nursing-education-professional-identity-2026|La revisión de enfermería (2026)]], que lee 489 estudios de 47 países a través de la adquisición de habilidades de Benner, la [[cognitive-load-theory|teoría de la carga cognitiva]], el sesgo de automatización y la formación de identidad de Wenger, concluye que la misma herramienta ayuda o daña según desplace trabajo ajeno a la competencia o constitutivo de ella.

### Cuando el sesgo se nombra como riesgo en lugar de medirse

Una parte importante de la literatura incluye el sesgo de automatización en un modelo de amenazas sin ponerlo a prueba, y la distinción importa para cuánto peso puede cargar el concepto. [[ahmadfard-interactive-oer-review-2026|La revisión de REA interactivos (2026)]] lo incluye entre los riesgos recurrentes que erosionan la agencia de [[learners|estudiantes]] y docentes, enumerado y no medido. [[alshahrani-health-sciences-ai-use-2026|La encuesta de ciencias de la salud (2026)]] lee las preocupaciones [[ethics|éticas]] de 310 estudiantes como un argumento a favor de una [[professional-training|formación profesional]] que cubra el sesgo de automatización de forma explícita. [[ai-literacy-legal-translation-2026|El estudio de traducción jurídica (2026)]] pide que la posedición y la verificación se enseñen como habilidades calificadas, y nombra las presiones del sesgo de automatización y de la ilusión de calidad que hacen fácil pasar por alto las malas traducciones. [[morales-cevallos-ai-forensic-science-education-2026|La revisión de ciencias forenses (2026)]] encuentra el sesgo de automatización documentado en sus estudios incluidos y propone ejercicios de casos construidos a partir de fallos reportados. [[rana-genai-design-thinking-2025|El estudio de pensamiento de diseño (2025)]] lo convierte en un requisito de diseño: [[scaffolding|andamiajes]] que mantienen el juicio humano en el centro y contrarrestan tanto la descarga como el sesgo de automatización.

Un sesgo distinto se asienta en la salida y no en la persona usuaria. En Esmeraldas (Ecuador), 90 actores educativos y comunitarios describieron que las herramientas de imagen alteraban el tono de piel, la textura del cabello y los rasgos faciales de participantes afroecuatorianos; uno lo calificó de «una forma de racismo, aunque sea digital»: un daño representacional que ninguna métrica de exactitud registra ([[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales y García Iturralde, 2026]]).

Un experimento de educación odontológica manipuló solo la etiqueta de la fuente en recomendaciones idénticas y encontró tasas de deferencia y de corrección muy cercanas bajo atribuciones a la IA y al profesorado, con estimaciones demasiado imprecisas para establecer equivalencia [[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic et al. (2026)]].

[[automation-bias-human-ai-review-2025|Romeo y Conti (2025)]] sostienen que el constructo se ha tratado como un solo error cuando en realidad son dos. Los errores de comisión aceptan un consejo erróneo; los de omisión no actúan cuando el sistema calla. En 35 estudios, la pericia redujo los errores de comisión y dejó planos los de omisión —en un estudio con 27 radiólogos, la aceptación de falsas alarmas cayó del 79,7% al 19,8%—, y las personas usuarias detectaron los fallos de la IA menos fácilmente que las falsas alarmas, por lo que una explicación puede reparar los primeros y no alcanza los segundos.

## Dónde la evidencia es escasa, mixta o inversa

**Una predicción que falló.** La literatura sobre el sesgo de automatización predice que quienes dudan de su propio juicio son los que más se apoyan en las máquinas, de modo que una [[self-efficacy|autoeficacia]] baja debería producir una confianza excesiva alta. [[kim-overtrust-ai-literacy-2026|El estudio de confianza excesiva (2026)]] encontró el signo contrario: el estudiantado seguro adoptó antes la [[generative-ai|IA generativa]], acumuló experiencias positivas y confió más en la herramienta. El diseño es transversal y no puede establecer ninguna secuencia, algo que los autores dicen más de una vez, así que el hallazgo no invierte el mecanismo, pero sí muestra que la versión de aula puede no correr en la dirección que predice la versión de laboratorio.

**Falta el experimento decisivo.** Nadie ha realizado la comparación entre calificación cegada y no cegada que aislaría el anclaje por puntuaciones automáticas, así que el salvaguarda de la persona en el bucle en la calificación descansa en la verosimilitud. Lo mismo vale para los paneles: los estudios describen lo que se muestra al profesorado, y rara vez lo que hace de forma distinta por ello.

**Las afirmaciones conceptuales superan a las mediciones.** [[haiml-human-centered-ai-metacognitive-model-2026|El modelo HAIML (2026)]] construye su marco sobre la investigación del sesgo de automatización y ofrece un marco didáctico y no una prueba de ella. El ciclo de asociación cognitiva ofrece seis proposiciones y una agenda de investigación. Ambos son útiles para el diseño y ninguno es evidencia del tamaño del fenómeno en educación.

**El argumento de las apuestas es la parte más sólida.** Los ensayos atan el mecanismo a consecuencias institucionales: [[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz y Castro Samayoa (2026)]] nombran el sesgo de automatización como uno de tres mecanismos que erosionan la práctica de la ciudadanía crítica, y [[academic-erasure-complexity-ai-writing-2026|el análisis de la vigilancia institucional del uso de IA (2026)]] lo vincula al trabajo afectivo de hacer cumplir la [[educational-policy-ai|política de IA]]. [[llm-fallacy-misattribution|El análisis de la falacia del LLM]] aporta la distinción cercana más limpia: el sesgo de automatización trata de la dependencia excesiva de un sistema durante una decisión, mientras que su objeto es la percepción de quien usa la herramienta de que una salida fue competencia propia.

## Implicaciones para la práctica

- **Haga la comprobación barata y ciega.** Registre el juicio humano antes de mostrar el de la máquina, o retenga la puntuación hasta que haya una valoración. El cegamiento es la intervención que el campo propone una y otra vez y no ha probado.
- **Publique qué podía ver el sistema.** Una recomendación construida solo con el tiempo de finalización debería decirlo; el profesorado puede descontar una entrada escasa si sabe que es escasa.
- **No cuente un botón de rechazo como supervisión.** Pregunte qué tendría que ser cierto para que una persona lo pulsara, y qué recompensa el proceso.
- **Enseñe la verificación como habilidad calificada.** La posedición, el recálculo y la comprobación de fuentes pertenecen al [[curriculum-design|currículo]] y no a un párrafo de política.
- **Proteja el trabajo constitutivo.** La evidencia de enfermería sugiere que la frontera que merece defenderse no son las «tareas sin IA», sino las tareas a través de las cuales se forma la pericia.

## Concepciones erróneas

- **«Solo importa cuando la IA se equivoca.»** Opera con más limpieza cuando la IA acierta y la persona deja de comprobar; los mecanismos del trabajo de campo no necesitan ninguna salida falsa.
- **«Es lo mismo que confianza baja o confianza alta.»** La calibración es un estado; el sesgo de automatización es el error que permite un flujo de trabajo mal calibrado. La confianza insuficiente produce su propio fallo: rechazar buenas recomendaciones.
- **«Una persona en el bucle lo arregla.»** El bucle vale lo que vale la oportunidad de intervenir, y los estudios de calificación no han medido el anclaje.
- **«Es un problema del estudiantado.»** El profesorado, los evaluadores, los anotadores y los [[administrator|administradores]] son quienes firman en todos los diseños que describe la literatura.
- **«Es un defecto de carácter que una mejor formación elimina.»** La formación ayuda, pero la misma persona se comporta de forma distinta según si la verificación es barata, si la salida es fluida y si discrepar tiene un costo.
