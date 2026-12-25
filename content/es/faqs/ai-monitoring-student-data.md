---
title: "¿Qué deben saber los educadores sobre la vigilancia con IA y la recopilación de datos del estudiantado?"
created: "2026-12-17T11:55:55-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
source_updated: "2026-12-22T09:00:00-05:00"
translation_of: faqs/ai-monitoring-student-data
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

Suponga que el jefe de su departamento le pregunta cuántos estudiantes vinieron a verlo durante su horario de consulta este semestre.

Puede que tenga que estimarlo.

¿Y si le pidieran una lista de los estudiantes, junto con las preguntas que le hizo cada uno?

¿Y una grabación de cada conversación? ¿Una estimación de lo ansioso o confundido que parecía cada estudiante? ¿Una predicción de la probabilidad de que cada uno suspendiera su curso?

Por cierto, si les hubiera dicho de antemano a sus estudiantes que proporcionaría toda esa información, ¿cuántos habrían venido a verlo?

Ahora suponga que añade un [[intelligent-tutoring|tutor de IA]] a su curso en línea. ¿Cuál de las cosas anteriores le gustaría ver en el panel de su instructor?

**¿Cuál de esas cosas se registrará aunque nunca mire el panel?**

## Si solo tiene un minuto

**Decida qué haría de forma diferente por un estudiante si tuviera la información. Después fíjese en qué poca información necesita para hacerlo.**

Si 20 estudiantes le preguntan a su tutor de IA qué significa «evaluar críticamente», quizá quiera proporcionar un ejemplo. ¿Necesita sus nombres? ¿Todas sus conversaciones? ¿Una medida de la frustración de cada estudiante?

Si un estudiante quiere que usted mire un intercambio concreto, déle una forma de enviárselo.

Yo dejaría desactivadas la puntuación automática de la atención y las emociones. No use las peticiones de ayuda de un estudiante como evidencia contra él al calificar, asesorar o tomar decisiones de admisión.

**¿Seguirán los estudiantes sintiéndose cómodos para pedir ayuda, equivocarse y probar ideas cuando sepan quién está mirando?** Esa es una pregunta educativa además de una pregunta sobre [[privacy|privacidad de los datos]].

## ¿Qué estamos vigilando exactamente?

Hacemos [[learning-analytics|analítica del aprendizaje]] mucho antes de ChatGPT. Puede usar información sobre los estudiantes para mejorar un curso sin IA. Y puede usar [[ai-education|IA en su enseñanza]] sin darle información sobre estudiantes individuales.

Por ejemplo, suponga que su [[edtech-platform|sistema de gestión de aprendizaje]] le informa de que un estudiante no ha abierto el capítulo 4.

- **¿Qué se registró?** No consta que el estudiante abriera el enlace al capítulo 4 de su curso.
- **¿Qué concluimos?** Que el estudiante no hizo la lectura.
- **¿Qué hicimos al respecto?** Le restamos puntos de participación.

¿Y si el estudiante hubiera descargado el libro de texto entero la primera semana de clase?

El software podría haber mantenido un registro absolutamente exacto. El error lo aportamos nosotros. La IA también puede automatizar los dos últimos pasos.

Y suponga que el estudiante *no* hizo la lectura. ¿Respondería de otra manera si descubriera que el enlace al capítulo 4 estaba roto para todo el que usaba un teléfono?

## ¿Qué tipos de datos de estudiantes se recogen a veces?

Lo que una herramienta concreta **observa, infiere, guarda y comparte** pueden ser cuatro cosas distintas. Estos ejemplos proceden de productos y proyectos de investigación diferentes. Compruebe qué funciones usa realmente su institución.

| Datos | ¿Qué puede recogerse o inferirse? | ¿Qué podría salir mal y qué podría hacer de otra manera? |
| --- | --- | --- |
| Actividad del curso | Inicios de sesión, clics, tiempo en una página, pausas de vídeo, asistencia y publicaciones en debates. | Dejar una página abierta puede parecer horas de estudio. Pida a los estudiantes que apliquen una idea de la lectura. |
| Trabajo y práctica del estudiantado | Respuestas, intentos incorrectos, peticiones de pistas, borradores, revisiones, código y retroalimentación. | Contar cada error en contra del estudiante le da un incentivo bastante bueno para practicar en otro sitio. Diga qué intentos cuentan y mantenga la práctica separada de la calificación. |
| Conversaciones y archivos | Prompts, respuestas, títulos de chat, audio, transcripciones, trabajos subidos, fotos y documentos. | Un estudiante puede mencionar una discapacidad, un problema familiar o información personal de otra persona. Deje que el estudiante comparta un intercambio seleccionado. Compruebe quién puede recuperar el resto. |
| Trabajo manuscrito y pizarras digitales | Fotos de una página, texto de [[ocr-handwriting-recognition|OCR]] o una repetición de trazos de bolígrafo, pausas y borrados. | ¿Puede un estudiante enviar un solo problema sin compartir todo el cuaderno? Pregunte si eliminar la foto elimina también la transcripción y cualquier repetición. |
| Escritura y actividad informática | Ritmo de escritura, pausas, texto pegado, ediciones, cambios de ventana y capturas de pantalla. | Un estudiante puede redactar sin conexión, usar dictado o pasar a una referencia aprobada. Pregunte por el trabajo antes de sacar conclusiones sobre la autoría. |
| Información de cuenta, dispositivo y ubicación | Direcciones de correo electrónico, direcciones IP, identificadores de dispositivo, cookies, horas de inicio de sesión y, a veces, registros de ubicación o de Wi-Fi del campus. | Los registros recogidos para solucionar un problema de conexión pueden combinarse para rastrear los movimientos de alguien. Limite el acceso y descarte usos no relacionados. |
| Entorno del examen | Grabaciones de cámara web y micrófono, escaneos de la habitación, voces de fondo y otras personas que estén en casa. | Un compañero de habitación nunca se matriculó en su curso. Considere una opción supervisada en el campus u otra forma de demostrar la destreza. |
| Datos de identidad y biométricos | Fotos de identificación, coincidencia facial o una representación numérica de un rostro o una voz usada para reconocer a alguien. | Una coincidencia fallida puede dejar a un estudiante fuera de un examen. Ofrezca otra forma de verificar la identidad con prontitud. Pregunte si el sistema conserva un registro biométrico reutilizable. |
| Atención y emoción | Mirada, movimientos de cabeza, expresiones faciales, voz o elección de palabras usados para estimar aburrimiento, ansiedad, atención o confusión. | Mirar hacia abajo para resolver un problema en papel puede parecer falta de atención. Pida a los estudiantes que le muestren cómo abordaron el problema. |
| Señales fisiológicas | Frecuencia cardíaca, conductancia de la piel o, en algunos contextos de investigación, actividad eléctrica del cerebro registrada mediante [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Un cambio en la activación tiene muchas explicaciones posibles. Pregunte qué decisión educativa justifica recoger una señal corporal en primer lugar. |
| Registros combinados y predicciones | Calificaciones, historial de matriculación, notas de asesoría y registros de ayuda financiera combinados con datos de actividad para predecir el abandono o recomendar un curso. | Una estimación puede seguir a un estudiante a otro curso o influir en la recomendación de un asesor. Muestre la evidencia, deje que el estudiante la corrija y especifique cuándo caduca la predicción. |

¿Y la raza, la edad, la discapacidad o la primera lengua? Puede tener buenas razones para comprobar si un sistema marca a un grupo de estudiantes con más frecuencia que a otro. Dé a las personas autorizadas para hacer ese análisis solo la información que necesitan. Eso no significa que el software de tutoría necesite saber la situación de discapacidad de un estudiante para ofrecer una pista.

Una fuente de datos de estudiantes que se pasa por alto fácilmente es **usted**. ¿Ha pegado alguna vez el correo electrónico, la publicación en un debate o la tarea de un estudiante en una herramienta de IA para ayudarle a responder?

Incluso después de quitar el nombre, ¿qué tan anónimo es el correo electrónico del único estudiante de su grupo clínico del martes por la noche que faltó a la rotación de la semana pasada? Puede pedir ayuda para explicar la política de recuperación usando un ejemplo ficticio.

## ¿Cómo podría usar la analítica del aprendizaje para mejorar mi enseñanza?

Suponga que pregunta a su clase cuánto costará un libro de texto de \$100 si el precio sube un 20% y luego baja un 20%.

Bastantes responden \$100.

Me interesaría saber por qué. He aquí un prompt que podría dar a un asistente de IA sin darle el libro de calificaciones.

> Mis estudiantes creen que una subida del 20% seguida de una bajada del 20% deja el precio igual. Sugiere dos explicaciones posibles para su respuesta y una pregunta que me ayude a distinguirlas.

Por ejemplo, ¿creen los estudiantes que los dos porcentajes se anulan automáticamente o les cuesta calcular el segundo porcentaje?

Pruebe a preguntar: «¿Cuánto es el 20% de \$120?»

Ahora pida a los estudiantes que expliquen por qué el precio subió \$20 y bajó \$24, dejándole un libro de texto de \$96. Una semana después, pruebe una pregunta similar con un aumento y un recorte salarial.

Acaba de usar información sobre sus estudiantes para evaluar la eficacia de *su enseñanza*.

En [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|un estudio del sistema de tutoría de matemáticas ASSISTments]], los investigadores animaron aleatoriamente a algunos docentes a mirar un informe de tareas. Encontraron evidencia de que ver el informe ayudó a más estudiantes a completar la siguiente tarea. No encontraron una mejora fiable en la medida de aprendizaje del estudio.

Si necesita contactar con un estudiante individual, ¿qué mensaje preferiría recibir?

> Nuestro sistema de alerta temprana lo ha identificado como un estudiante con poco compromiso y alto riesgo de fracaso.

> No veo su primera tarea en el libro de calificaciones. Si la entregó, dígamelo para que pueda comprobar qué pasó. Si le cuesta empezar, ¿le ayudaría repasar juntos la primera pregunta?

Por cierto, ¿necesitaba IA para enviar el segundo mensaje?

## ¿Y si el sistema de alerta temprana es 90% exacto?

Suponga que evaluamos un sistema con los registros del semestre pasado. Solo le dimos información que habría estado disponible una semana antes de la fecha límite de una tarea. De 100 estudiantes, 10 no entregaron la tarea.

El sistema identifica correctamente al 90% de los estudiantes que no la entregaron y al 90% de los que sí la entregaron.

**De los estudiantes señalados, ¿cuántos no entregaron realmente la tarea?**

| Qué ocurrió | Señalados | No señalados |
| --- | ---: | ---: |
| No entregó la tarea | 9 | 1 |
| Entregó la tarea | 9 | 81 |

**La mitad.** Nueve de las 18 alertas eran falsas alarmas. El sistema también pasó por alto a un estudiante que podría haberse beneficiado de algo de ayuda.

Hay otra forma de ser 90% exacto. Predecir que *todos* entregarán la tarea.

Estos números son inventados. Pida a su proveedor que rellene la misma tabla con datos de cursos como el suyo. Pregunte a quién se señala innecesariamente y a quién se pasa por alto. En [[fairness-theatre-early-warning-systems-2026|un preprint con 168.550 registros de un community college de Ontario]], los investigadores probaron seis formas de hacer más justo un sistema de alerta temprana reconstruido. Algunos cambios desplazaron los errores de un grupo a otro. Ninguno resolvió el problema de forma consistente.

¿Usaría esas 18 alertas para enviar un recordatorio? ¿Para poner una advertencia en el expediente de asesoría de cada estudiante? ¿Para recomendar un cambio de especialidad?

Por cierto, ¿cuánto costaría recordar a los 100 estudiantes que la tarea vence?

Una vez que empieza a contactar con estudiantes, hay otra complicación. Si un estudiante entrega la tarea *porque* usted lo contactó, ¿fue eso una falsa alarma? Compare el nuevo enfoque con su alcance habitual. Averigüe quién recibió ayuda útil a tiempo, quién completó el trabajo y qué aprendió. Mantenga una vía para que los estudiantes pidan ayuda tanto si se les señaló como si no.

## ¿No ayudaría saber cuándo están confundidos los estudiantes?

Claro. También me gustaría saber *qué* les confunde.

Suponga que mira a un estudiante resolver un problema de matemáticas. El estudiante frunce el ceño, mira hacia otro lado y deja de escribir. ¿Debería interrumpir el tutor de IA? ¿Dar una pista? ¿Hacer el problema más fácil?

¿Y si el estudiante estaba a punto de resolverlo?

Una forma de averiguarlo es dar al estudiante una opción.

> ¿Querrías una pista, un ejemplo similar o un poco más de tiempo?

Puede hacerlo sin encender la cámara web.

La [[affective-computing|computación afectiva]] incluye esfuerzos por inferir sentimientos a partir de expresiones faciales, voz y comportamiento. El [[sensor-and-gaze-analytics|seguimiento ocular]] puede estimar hacia dónde miró. ¿Qué haría falta para establecer [[student-engagement|si estaba comprometido]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] plantea una pregunta que vale la pena considerar. ¿A qué manera de expresar interés, incomodidad o respeto le enseñamos al sistema a reconocer? ¿Qué tan cómodo estaría si su nota de participación dependiera de hacer la cantidad esperada de contacto visual?

Y la propia cámara puede cambiar lo que intenta observar. En [[fernando-multi-agent-scaffolding-articulation-gap-2026|un estudio con 31 estudiantes que practicaban entrevistas técnicas]], alrededor de un tercio informó de sentirse cohibido con la cámara web vigilando sus reacciones.

Hay otras dos preguntas que creo que tendemos a confundir.

- ¿Confía en el tutor de IA para que le ayude con el inglés?
- ¿Confía en que descubra cómo se siente y comunique esa información a su instructor?

En [[ironsi-emotional-data-privacy-ai-elt-2026|la encuesta de Ironsi a 112 estudiantes de primer año]] tras una demostración de 15 minutos, los estudiantes vieron beneficios potenciales y expresaron preocupaciones sobre la privacidad emocional. Mayores preocupaciones por la privacidad se asociaron con menos confianza en las interpretaciones del software. Este fue un estudio de las percepciones de los estudiantes. No probó si el software podía saber cómo se sentía alguien.

En [[huang-trust-emotions-agency-ai-language-2026|otra encuesta a 732 estudiantes de idiomas]], una mayor confianza en la retroalimentación de la IA se asoció con sentirse más en control del propio aprendizaje. ¿Qué pasaría con esa confianza si añadiera vigilancia emocional a una herramienta que los estudiantes ya consideraban útil?

## ¿Y si me preocupa que se haga trampa?

Suponga que su servicio de [[remote-proctoring|supervisión en línea]] informa de que un estudiante miró fuera de la pantalla 14 veces durante un examen.

**¿Cuántas veces miraría fuera de la pantalla un estudiante honesto?**

¿Había permitido papel para borrador? ¿Dónde estaba la calculadora del estudiante? ¿Podía leer toda la pregunta sin desplazarse? ¿Trató de hacer el examen usted mismo en las mismas condiciones?

Una [[harerimana-remote-proctoring-nursing-scoping-2026|revisión de la supervisión remota en la educación de enfermería]] describe la gama de datos que recogen estos sistemas. Verificar quién hace un examen y grabar todo lo que ocurre en su habitación durante dos horas son dos decisiones separadas.

Una revisión crítica de 2026 sobre la supervisión de exámenes en línea basada en IA llega al mismo límite desde los datos de alertas. En una evaluación de 244 estudiantes en 14 cursos, la tasa automática de infracciones del 35,61% bajó al 25,95% tras la revisión humana, y los autores describen movimientos breves, sonidos de fondo, pérdida de conexión y comportamientos relacionados con adaptaciones como contexto que una alerta aislada no puede interpretar. También mapean riesgos de privacidad, ciberseguridad y equidad y proponen un marco de cuatro capas que mantiene la revisión humana en el bucle en lugar de tratar la acusación automática como el punto final ([[chibwinja-agentic-ai-exam-proctoring-2026|Chibwinja y Mtonga (2026)]]). Una tasa de alertas es el tamaño de una cola, no una tasa de mala conducta.

Yo trataría una alerta de supervisión más o menos como trataría una puntuación de un [[ai-detection|detector de escritura con IA]]. No usaría ninguna de las dos como prueba de mala conducta. Revise la evidencia pertinente, explique la preocupación en privado y dé al estudiante la oportunidad de responder antes de tomar una decisión. Ofrezca una apelación oportuna ante alguien que pueda cambiar el resultado y corregir el expediente.

Si necesita averiguar si los estudiantes pueden interpretar un resultado de laboratorio, pruebe a darles un resultado ligeramente distinto y preguntarles qué, si algo, cambiarían en su interpretación. Esa es una pregunta sobre [[assessment-validity|qué mide realmente la evaluación]].

## No guardamos el chat. ¿Qué más podría averiguar alguien?

Suponga que el título de la conversación de un estudiante es «¿Cómo le digo a mi instructor que vivo en mi coche?»

¿Cuánto de la conversación tendría que leer?

En [[bekos-contextual-leakage-ai-chat-platforms-2026|un preprint de 2026 que informa de una auditoría de 42 sitios web de chat con IA]], los investigadores encontraron que 21 enviaban títulos de conversación a rastreadores de terceros. Nueve enviaban el texto real de los prompts. Probaron una mezcla de sitios de propósito general y especializados, incluidas herramientas educativas, con el consentimiento de rastreo aceptado. La versión de su institución puede estar configurada de otra manera. Pida a su personal de TI que lo compruebe con una cuenta de prueba.

¿Y si la empresa elimina el chat pero conserva un resumen, una estimación de la situación financiera del estudiante o una puntuación de riesgo basada en parte en esa conversación?

**Una inferencia sobre un estudiante también es información sobre el estudiante.** Inclúyala cuando pregunte quién tiene acceso, qué se corrige y qué se elimina.

Aquí hay una cuestión ética incluso si cada palabra es exacta y la información se guarda de forma segura. Un estudiante podría estar bastante dispuesto a compartir esa conversación con alguien que pueda ayudarle a encontrar vivienda. ¿Querría compartirla con el miembro del profesorado que decide quién obtiene una pasantía competitiva?

## ¿No aceptaron los estudiantes esto?

¿Qué pasa si hacen clic en «No estoy de acuerdo»?

Si la respuesta es que no pueden completar la tarea, ¿qué ha averiguado sobre su disposición a ser vigilados?

En [[karran-multi-stakeholder-responsible-ai-2025|un estudio con 1.198 estudiantes, docentes y familias]], los participantes consideraron cuatro usos de la IA, incluidos responder preguntas, tutoría, calificación y apoyo emocional. Lo que la gente consideraba aceptable variaba según la aplicación y según a quién se preguntaba. Yo desconfiaría de una encuesta de campus que solo preguntara si la gente apoya «usar IA en la educación».

Dé a los estudiantes voz en lo que se comparte. En [[ko-hughes-vsd-student-centered-its-2026|un proyecto de tutoría de un community college]], los estudiantes querían controlar lo que sus instructores podían ver. Los instructores querían suficiente información para ayudar. Un diseño que probaría es un botón **«Compartir esta pregunta con mi instructor»**. Muestre a los estudiantes exactamente lo que se enviará, déjeles editarlo y dígales cuándo deben esperar una respuesta.

Esa es también una forma de fomentar la [[help-seeking|conducta de búsqueda de ayuda]] y dar a los estudiantes cierto [[agency|control sobre su aprendizaje]]. Si tengo que preguntarme si hacer una pregunta bajará mi nota, puedo decidir guardármela.

### ¿Qué podría decir a mis estudiantes?

He aquí un ejemplo hipotético para una herramienta de práctica opcional. Compruebe cada promesa, incluidos los 30 días, antes de adaptarla para su clase.

> Puedes practicar tantas veces como quieras. Puedo ver qué preguntas dieron más dificultad a la clase. No puedo ver tus conversaciones individuales a menos que decidas enviarme parte de una. Tus intentos de práctica y peticiones de pistas no cuentan para tu nota.
>
> La empresa que gestiona el tutor guarda los chats durante 30 días para solucionar problemas. Su personal de soporte puede verlos. Por favor, no incluyas nombres ni datos personales. Puedes usar los problemas de práctica y las explicaciones de respuesta del curso en su lugar, sin efecto en tu nota.
>
> Si quieres ayuda, crees que un registro es incorrecto o quieres saber más sobre qué se guarda, envíame un mensaje privado del curso.

Si no puede completar parte de esa explicación, acaba de identificar una pregunta que hacer antes de asignar la herramienta.

## ¿Qué preguntaría a las personas que desarrollan o compran el software?

Les pediría que **siguieran la pregunta de un estudiante ficticio desde que se escribe hasta que se elimina**. Use una cuenta de prueba. Abra la vista del estudiante, la del instructor y la del administrador. Después averigüe qué pueden ver la empresa y cualquier otra empresa que utilice.

[[tettegah-beets-responsible-ai-2026|El marco BEETS propuesto por Tettegah]] conecta [[bias-mitigation|sesgo]], [[equity-in-ai-education|equidad]], [[ethics|responsabilidad ética]], [[trust|confianza del estudiante]] y seguridad. He aquí cómo lo aplicaría a un tutor de IA que señala a estudiantes que piden ayuda repetidamente.

| Cuestión | Qué preguntaría |
| --- | --- |
| Sesgo | ¿Pedir la misma pregunta en una segunda lengua, usar dictado o tardar más en escribir cambia la señal? Pruébelo. |
| Equidad | ¿Quién recibe un tutor como resultado? ¿A quién se traslada a trabajo más fácil? ¿Qué pasa con los estudiantes con dificultades que nunca inician sesión? |
| Ética | Animamos a los estudiantes a pedir ayuda. ¿También decidimos dejar que un comité de admisiones vea con qué frecuencia la pidieron? ¿Quién podría autorizar ese cambio? |
| Confianza | ¿Pueden los estudiantes averiguar por qué se les señaló, estar en desacuerdo y ver qué se hizo al respecto? ¿Harían la siguiente pregunta? |
| Seguridad | ¿Puede un instructor de otra sección, un exempleado o alguien con un enlace reenviado ver el registro? ¿Qué pasa con las copias descargadas? |

**Si enseña o diseña cursos**, pruebe la actividad como estudiante. Desactive la vigilancia innecesaria. Asegúrese de que rechazar una función opcional deje a los estudiantes una forma comparable de participar, con el mismo crédito, fechas límite y acceso a ayuda. Preserve los ajustes individuales.

**Si desarrolla software educativo**, separe la información necesaria para dar una pista ahora de lo que se guarda sobre una persona. Cuando sea posible, procese la información en el dispositivo del estudiante y descártela después de usarla. Revise los registros, los rastreadores de terceros y las exportaciones en busca de copias. Mantenga la vigilancia opcional desactivada por defecto. Permita que los usuarios revisen lo que el sistema infirió y soliciten una corrección. Pruebe qué pasa después de una corrección. ¿La actualización automática de mañana vuelve a poner la etiqueta errónea?

**Si administra un programa o compra software**, especifique en el contrato quién puede usar cada tipo de datos, con qué finalidad y durante cuánto tiempo. Descarte la publicidad y la reutilización no autorizada para entrenar modelos o para investigación. Incluya subcontratistas, notificación de incidentes, copias de seguridad, exportaciones y eliminación al terminar el contrato. Pida a alguien que demuestre la eliminación. Presupueste tiempo para que el personal revise alertas y responda a los estudiantes.

**Si está revisando una alerta**, mire el trabajo subyacente antes de leer la recomendación de la IA, cuando sea posible. La [[human-in-the-loop-ai|revisión humana]] no logra gran cosa si quien revisa tiene cinco segundos, un icono rojo y ninguna autoridad para estar en desacuerdo.

### ¿Y las leyes y las políticas institucionales?

Consulte [[regulation|las normas que se aplican donde enseña]] con el personal de privacidad, [[accessibility|accesibilidad digital]] y legal de su institución. Pregunte qué registros deben conservarse, qué usos están permitidos y cuándo deben notificarse o pedirse permiso a los estudiantes o a las [[parents-and-families|familias]]. Mantenga los registros obligatorios separados de la vigilancia opcional. Si trabaja con niños, explíqueles la práctica en términos que entiendan, incluso cuando la decisión la tome un adulto.

En Estados Unidos, empiece por los recursos del Departamento de Educación sobre [privacidad del estudiante y tecnología educativa](https://studentprivacy.ed.gov/privacy-and-education-technology) en relación con FERPA y por la [guía de la Comisión Federal de Comercio sobre la privacidad en línea de los niños y las escuelas conforme a COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). En la Unión Europea, el [artículo 5(1)(f) de la Ley de IA](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) prohíbe usar IA para inferir emociones a partir de datos biométricos en instituciones educativas, con excepciones limitadas por motivos médicos o de seguridad.

Su institución también puede decidir descartar una práctica en su [[educational-policy-ai|política de IA]], aunque sea legalmente permisible.

## Una última pregunta

Suponga que el número de estudiantes que piden ayuda a su tutor de IA cae a la mitad la semana después de decirles que puede leer sus conversaciones.

¿De repente se volvieron mejores en la materia?

Si está evaluando un sistema nuevo, pregunte también a los estudiantes en privado qué *dejaron* de hacer. Incluya a los estudiantes que abandonaron su uso. Acuerden de antemano quién puede actuar a partir de las respuestas. Si la vigilancia disuade a los estudiantes de practicar, hacer preguntas o admitir que están confundidos, desactívela mientras investiga.

Incluya a los estudiantes en decidir [[governance|qué pasa con sus datos]]. Al igual que con su horario de consulta, un buen punto de partida es [[pedagogical-safety|hacer que sea seguro hacer una pregunta]].

## Adónde ir después

- [[ai-bias-fairness-education|¿Cómo podemos reconocer y abordar el sesgo en la IA educativa?]]
- [[ai-anxiety-wellbeing|¿Cómo afecta la IA a la ansiedad y el bienestar de los estudiantes?]]
- [[should-we-use-ai-detectors|¿Deberíamos usar detectores de IA?]]
- [[adopting-ai-options-and-issues|¿Qué deberíamos considerar al adoptar herramientas de IA?]]
- [[institutional-ai-policy|¿Cómo redactamos e implementamos una política institucional de IA?]]
- [[checking-whether-educational-ai-works|¿Cómo sabemos si una IA educativa está funcionando?]]
- [[equity-ethics-pedagogical-safety-research|¿Cómo deberían los investigadores abordar la equidad, la accesibilidad, la privacidad, la ética y la seguridad pedagógica?]]
