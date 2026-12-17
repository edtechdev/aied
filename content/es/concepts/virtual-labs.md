---
title: Laboratorios virtuales y remotos
created: "2026-12-01T17:45:00-05:00"
updated: "2026-12-17T04:24:11-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
translation_of: concepts/virtual-labs
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
connected_resources: [edrys-lite, liascript]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Laboratorios virtuales y remotos**: el trabajo de laboratorio realizado sin un banco en la sala. Un **laboratorio remoto** permite al estudiantado operar aparatos reales a través de un navegador, mientras que un **laboratorio virtual** sustituye el aparato por un modelo. En la [[ai-education|IA en la educación]] los dos suelen contarse como un único tratamiento, «el laboratorio en línea», que es cómo se equivoca una decisión curricular. Uno conserva la medición real, la contaminación y el fallo; el otro conserva el alcance, la repetibilidad y unos puestos casi gratuitos. La [[generative-ai|IA generativa]] aparece ahora en ambos lados de esa línea: como [[intelligent-tutoring|tutor]], como capa de autoría y como la cosa que se estudia.

## Preguntas para reflexionar

- Cuando el estudiantado no puede acceder a un laboratorio físico, ¿qué debe preservarse para que la experiencia siga siendo un experimento: el equipamiento, la medición, la incertidumbre, el fallo?
- Un laboratorio remoto opera equipamiento real que el estudiantado nunca toca; un laboratorio virtual ejecuta un modelo. ¿Cuál de los dos enseña una habilidad científica y cuál enseña un procedimiento?
- ¿Qué le ocurre a un curso de laboratorio cuando el aparato está simulado con tanta fidelidad que nada puede romperse de forma inesperada?
- Si una [[k-12|escuela]] pudiera pagar un único equipo remoto compartido o treinta puestos virtuales, ¿qué debería comprar y para qué curso?

## Introducción

El trabajo de laboratorio es donde la [[science-education|educación científica]] conserva su pretensión de tratar sobre el mundo y no sobre símbolos. También es la parte más cara del currículo, la más difícil de programar y la primera baja ante la distancia, la escasez y las normas de seguridad. Tres arreglos compiten hoy por ese lugar: el banco físico, el **laboratorio remoto** en el que el estudiantado opera aparatos reales a través de un navegador y el **laboratorio virtual** en el que el aparato es un modelo. La IA entró en los tres, a veces como la cosa que se estudia y a veces como un tutor situado al lado.

La distinción no es pedante. En un laboratorio remoto la medición es real, la muestra se consume y el equipamiento puede atascarse; lo que falta es la presencia física. En un laboratorio virtual nada puede atascarse, lo que elimina tanto la frustración como la lección. Leer la evidencia como si «laboratorio en línea» fuera un único tratamiento es cómo se equivoca una decisión curricular.

## Tres arreglos, dos variantes y dónde encajan los gemelos digitales

El laboratorio físico ofrece contacto no mediado con la materia, y su valor didáctico está unido a ese contacto: la calibración, la contaminación, una lectura que no se estabiliza. El laboratorio remoto conserva el aparato y elimina la sala, y por eso el mismo equipo puede servir a una escuela rural, a un segundo campus y a un estudiante que no puede desplazarse. El laboratorio virtual no conserva ninguno de los dos y a cambio se vuelve infinitamente repetible, inspeccionable y barato.

Dos variantes más difuminan la línea. La **virtualización** ejecuta el propio software de laboratorio en una máquina compartida o en la nube, un laboratorio de escritorio como servicio disponible las veinticuatro horas, lo que cambia el costo de alojamiento y no la [[pedagogy|pedagogía]]. La **realidad extendida y aumentada** superpone cualquiera de los dos arreglos con una interfaz espacial, de modo que el estudiantado puede caminar alrededor del aparato o manipular un banco fantasma.

**Los gemelos digitales** son el caso más interesante y el término más confuso de la literatura. En un contexto de laboratorio, un gemelo digital es una contrapartida computacional viva de un equipo físico, alimentada por sensores, que refleja el equipo real y puede interrogarse junto a él. Una [[meta-analysis-systematic-review|revisión sistemática]] de gemelos digitales en [[higher-ed|educación superior]] STEM encontró solo once estudios en cinco años, dominados por arquitecturas de tres y cinco capas y convergentes en hardware abierto y barato ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). Otra revisión de 145 unidades pregunta si la evidencia del gemelo sobre el equipamiento o sobre [[learners|quienes aprenden]] llega a cambiar lo que un tutor de IA hace después, y encuentra la mayoría de los sistemas en el extremo bajo de ese acoplamiento ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu et al., 2026]]). Eso es un instrumento para enseñar la relación entre un sistema y su modelo: mantenimiento predictivo, detección de anomalías, la brecha entre lo que se esperaba y lo que ocurrió. La misma expresión se usa también para una contrapartida de quien aprende: un modelo derivado de datos sobre el conocimiento, la conducta y la trayectoria de un estudiante. Son objetos distintos que sirven a propósitos distintos, y el segundo pertenece a la [[student-modeling|modelización del estudiantado]] y a la [[simulating-students|simulación de estudiantes]], no al equipamiento. Mezclarlos produce un sinsentido en el que el gemelo de un laboratorio se audita por su fidelidad a una persona.

## Qué muestra realmente la evidencia

El panorama más amplio procede de una revisión de alcance de 470 artículos publicados entre 2021 y 2026 ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez et al., 2026]]). Su hallazgo es estructural y no un efecto de aprendizaje: la investigación se concentra en la ingeniería universitaria, la física aparece con un volumen intermedio, la química en una minoría sostenida y la biología casi no aparece, y el desequilibrio se repite en quién construye la tecnología y quién la estudia después. Gran parte del trabajo de ingeniería, observan los autores, trata el aprendizaje del estudiantado como validación secundaria de que una plataforma funciona. Solo una minoría mide razonamiento científico, competencia experimental o [[critical-thinking|pensamiento crítico]], y menos aún sitúan el laboratorio dentro de una secuencia didáctica diseñada.

Donde un estudio compara modalidades directamente, el resultado merece enunciarse con precisión. En una unidad de física de 9.º grado invertida sobre la ley de Ohm, 90 estudiantes de tres clases intactas usaron un laboratorio virtual apoyado por IA, el mismo laboratorio virtual sin IA o un laboratorio físico ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li y Ahmad, 2026]]). El rendimiento resultó de 23,45, 20,51 y 16,57 sobre 30 respectivamente, y la [[cognitive-load-theory|carga cognitiva]] intrínseca bajó en el mismo orden mientras la carga pertinente subía. El laboratorio físico fue la condición más débil, un resultado que debería detener a un comité curricular y que se apoya en tres clases de una sola escuela.

La comparación que más a menudo decide la adopción no es virtual frente a físico, sino IA frente a ausencia de IA. Añadir un [[conversational-ai|agente conversacional]] a un laboratorio virtual elevó el rendimiento y la [[motivation|motivación intrínseca]] frente al mismo laboratorio sin él ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li y Ahmad, 2026]]); un [[knowledge-graph|grafo de conocimiento]], un asistente de recuperación anclado en el grafo, el enrutamiento adaptativo entre niveles de práctica y la simulación virtual, en conjunto, produjeron mejores puntuaciones de teoría y de operación de laboratorio que un módulo de virología sin cambios ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]). Construir la simulación misma es ahora barato: un LLM puede generar una simulación interactiva de física para una necesidad didáctica concreta en el tiempo que antes costaba un applet hecho a medida ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et al., 2025]]).

Un resultado invierte el entusiasmo. Probado como **asistente docente virtual** en un laboratorio de biología de [[undergraduate-education|grado]], ChatGPT fue juzgado menos exacto y menos eficaz pedagógicamente que asistentes docentes humanos de posgrado ante preguntas generadas por el estudiantado sobre un ejercicio de actividad enzimática ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru y Faulconer, 2026]]). Un tutor junto al banco no es automáticamente una mejora sobre una persona junto al banco.

Una implementación abierta concreta hace tangible ese arreglo. [[edrys-lite|edrys-Lite]] es un laboratorio remoto basado en el navegador: el [[teacher-role|profesorado]] escribe una clase como un archivo `lab.yml` que nombra salas y estaciones, el estudiantado se une mediante un enlace y quien ocupa una estación comparte aparatos reales con la sala a través de una conexión entre pares. El aparato sigue siendo real, que es lo que lo separa de la literatura sobre simulación anterior.

Su capa de IA, añadida a finales de 2026, separa dos tareas que el debate suele confundir. Un [[agentic-ai|agente docente]] se ejecuta en el servidor de desarrollo local, edita el archivo de clase y los módulos y lee la clase en vivo, de modo que un control conectado a nada aparece como un mensaje que nunca llegó y no como una conjetura. Un [[pedagogical-agent|agente tutor]] se sitúa dentro de la sesión, da pistas en lugar de respuestas, sigue una hoja de tareas que el estudiantado nunca ve y responde cada pregunta en un proceso aislado y sin herramientas. Ninguno de los dos es un estudio: se trata del perfil de un proyecto, y la separación es la parte que merece copiarse.

Lo que falta es un cuerpo de evidencia sobre la **transferencia**. Casi nada mide si la habilidad adquirida en un equipo remoto o en uno simulado sobrevive al contacto posterior con el aparato físico, que es una pregunta para la [[transfer-of-learning|transferencia del aprendizaje]] y para la [[assessment-validity|validez de la evaluación]] y no para la comparación de plataformas.

## Las disciplinas que poseen la pregunta

El trabajo de laboratorio se concentra en las materias que lo exigen, y el mapa conceptual debería seguir al aparato y no a la tecnología. La [[stem-education|educación STEM]] es el paraguas; la [[chemistry-education|química]], la [[biology-education|biología]] y la [[physics-education|física]] son donde viven la titulación, la micropipeta y el circuito. La [[engineering-education|educación en ingeniería]] aporta la mayor parte de la investigación sobre infraestructura (electrónica, robótica, control, fabricación y sistemas de energía) y es donde la literatura sobre gemelos digitales es más densa. En las profesiones, la [[medical-education|educación médica]] y la [[nursing-education|educación en enfermería]] ejecutan su propia versión de la pregunta mediante pacientes simulados y habilidades clínicas, donde un error es caro y repetir es normal.

La asimetría disciplinar importa para cualquiera que planifique la oferta: un programa que da por supuesto que existe un laboratorio remoto para química o biología, o para estudiantes de preuniversitario, está suponiendo algo que la literatura no respalda.

## Acceso, costo y seguridad

El argumento más fuerte a favor de los laboratorios remotos no es el rendimiento sino el alcance. La subcategoría de [[equity-in-ai-education|equidad]] de la revisión documenta proyectos de escuelas rurales, infraestructura compartida panafricana y acceso para personas con discapacidad, y el caso es simple: un equipo compartido entre instituciones cuesta menos por estudiante que aparatos en cada aula. Un laboratorio virtual va más lejos, ya que el puesto marginal es casi gratis. La seguridad argumenta en la misma dirección: un equipo remoto no puede lesionar al estudiantado, y a uno simulado se le puede permitir fallar de forma peligrosa a propósito.

El contraargumento trata de lo que desaparece. Manipular aparatos enseña calibración, cuidado y el reconocimiento de que medir es un acto físico con un costo, y ninguna sesión de navegador reproduce eso. La posición honesta es que estos arreglos sustituyen partes distintas del trabajo de laboratorio: el remoto para el acceso a la medición real, el virtual para el ensayo, la variación y la repetibilidad, el físico para el oficio del experimento.

## Conexiones

Los laboratorios virtuales y remotos se sitúan dentro de la [[simulation|simulación]] como un caso especial con aparato real en un lado, y dentro de la [[virtual-and-augmented-reality|realidad virtual y aumentada]] cuando la interfaz se vuelve espacial. Son una vía de impartición del [[experiential-learning|aprendizaje experiencial]] y dependen del [[learning-design|diseño del aprendizaje]] para cualquier secuencia didáctica que los rodee. Los gemelos digitales de quienes aprenden conectan con la [[student-modeling|modelización del estudiantado]] y la [[simulating-students|simulación de estudiantes]]; los gemelos de aparatos conectan aquí. La [[accessibility|accesibilidad]] y el costo impulsan el caso de adopción, y la [[generative-ai|IA generativa]] y los [[llm|LLM]] son la capa más reciente: tutor, generador y, en ocasiones, objeto de estudio.

## Implicaciones para la práctica

**Para el profesorado**

- Elija el arreglo por lo que necesita preservar, y no por lo que la institución puede alojar. El remoto encaja en un curso cuyo punto es la medición real (calibración, una lectura que no se estabiliza, una muestra que se comporta mal); el virtual encaja en el ensayo, la variación y la repetición, donde la misma ejecución puede repetirse cien veces sin costo.
- Pilote un laboratorio virtual en lugar de darlo por inferior. La única comparación directa de esta literatura tuvo un laboratorio virtual de 9.º grado superando al físico en rendimiento (23,45 frente a 16,57 sobre 30) y bajando la carga cognitiva intrínseca, en tres clases intactas de una escuela, lo que es una razón para probar y no una razón para sustituir.
- Trate la IA como una compra separada de la simulación. Añadir un agente conversacional al mismo laboratorio virtual elevó el rendimiento y la motivación intrínseca; añadir un asistente ChatGPT a un laboratorio de biología produjo un tutor que el estudiantado juzgó menos exacto y menos eficaz pedagógicamente que los asistentes docentes humanos de posgrado que estaban al lado.
- Diseñe el curso en torno al laboratorio y no al revés. La queja de la revisión de alcance es que se mide el funcionamiento de la plataforma mientras la secuencia que la rodea queda sin examinar, y la secuencia es lo que convierte una simulación en un curso de laboratorio.

**Para quienes diseñan currículos y programas**

- Calcule la sustitución con honestidad antes de prometer cobertura. Los equipos remotos son densos en ingeniería, intermedios en física, una minoría sostenida en química y casi ausentes en biología, y la oferta preuniversitaria es más delgada que el caso universitario que domina la investigación.
- Declare qué se pierde con el banco. Un equipo simulado ensaya el procedimiento pero no el oficio: la contaminación, una lectura que no se estabiliza y el costo de romper algo se aprenden manipulando lo real, y son justamente lo que la sustitución abandona.
- Presupueste el equipo compartido frente al puesto marginal. Un equipo compartido entre instituciones cuesta menos por estudiante que aparatos en cada aula, y un puesto virtual cuesta casi nada, y por eso el alcance, y no el rendimiento, es el argumento fuerte para adoptar cualquiera de los dos.

**Para quienes desarrollan**

- Informe sobre qué se validó su plataforma: el funcionamiento de la plataforma, una puntuación de operación de laboratorio o el razonamiento científico. La queja de la revisión es que lo primero se informa de rutina como lo tercero.
- Acopple la evidencia del gemelo a la siguiente acción didáctica. La revisión de 145 unidades de gemelos digitales encontró la mayoría de los sistemas en el extremo bajo de ese acoplamiento, lo que deja el gemelo como una pantalla y no como una entrada para la tutoría.
- Reserve la palabra «gemelo» para los aparatos. Un modelo del conocimiento de quien aprende pertenece a la [[student-modeling|modelización del estudiantado]]; llamarlo gemelo digital invita a una auditoría de fidelidad contra una persona.

## Concepciones erróneas

- **«Los laboratorios remotos y los virtuales son el mismo tratamiento, uno con hardware real.»** No lo son: uno preserva la medición, la contaminación y el fallo, mientras que el otro preserva la repetibilidad y el acceso.
- **«Los laboratorios remotos son peores que la manipulación directa, así que son un compromiso.»** La única comparación directa encontró el laboratorio virtual superando al físico en rendimiento y carga cognitiva. Es un solo estudio, pero no es evidencia de inferioridad.
- **«Un gemelo digital es un modelo del estudiantado con un nombre más bonito.»** Un gemelo de un equipo refleja estados del equipamiento; un gemelo de quien aprende modela conocimiento y conducta. Comparten una metáfora y no un método.
- **«Si la simulación es fiel, el aprendizaje sigue.»** La fidelidad es una propiedad del artefacto. El aprendizaje depende de lo que se pide al estudiantado hacer con él, y por eso la brecha central de la revisión es pedagógica y no técnica.
- **«La IA en el laboratorio siempre es un asistente.»** A veces es el vigilante (el reconocimiento facial confirma qué estudiante ejecutó un experimento remoto) y a veces el objeto del experimento mismo.
