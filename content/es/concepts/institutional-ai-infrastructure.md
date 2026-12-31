---
title: Infraestructura institucional de IA
connected_faqs: [future-directions-aied]
created: "2026-11-12T22:30:00-05:00"
updated: "2026-12-25T18:20:39-05:00"
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
translation_of: concepts/institutional-ai-infrastructure
source_updated: "2026-12-21T22:54:42-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Infraestructura institucional de IA** — la capa de cómputo, servicio, enrutamiento y control que una institución opera para que los modelos puedan usarse en la docencia, la investigación y la administración bajo sus propias reglas. Abarca las GPU y los clústeres que alojan los pesos, los servidores de inferencia que responden a las peticiones, la [[llm|pasarela]] que las mide y enruta, las fichas de modelo y los registros de auditoría que hacen inspeccionable el arreglo, las canalizaciones de datos que conectan los registros del estudiantado con los modelos, y el personal que mantiene todo funcionando. No es el mismo objeto que una [[edtech-platform|plataforma educativa]] (el contenedor que ve quien aprende) ni que la [[governance|gobernanza]] (la política que restringe a ambas).

## Preguntas para reflexionar

- ¿Dónde se ejecuta realmente el modelo en su institución, y alguien puede nombrar a la persona que respondería a eso sin consultarlo?
- ¿En cuál de las seis formas de adopción que siguen está ya, y en cuál creía estar?
- Si el noventa por ciento del uso viniera del diez por ciento de los usuarios, ¿le serviría mejor al presupuesto una licencia por puesto o una pasarela medida, y sabe qué forma tiene su uso?
- Un documento de política dice que las peticiones no deben salir de la jurisdicción. ¿Qué hay en su pila tecnológica que lo imponga, en lugar de pedir a la gente que lo recuerde?
- ¿Quién responde cuando una recomendación de articulación de cursos es errónea, y su infraestructura registra lo suficiente para responder a eso más adelante?
- Para una [[primary-education|escuela primaria]], ¿qué cambia cuando el modelo es pequeño y se ejecuta en el edificio en lugar de ser de escala frontera y remoto?

## Introducción

Las instituciones pasaron los primeros años de la [[generative-ai|IA generativa]] comprando acceso: una licencia de [[conversational-ai|chatbot]] aquí, un asistente de escritura allá, cada uno con sus propios términos y su propia ruta de datos. El resultado es una cartera que nadie puede describir en una frase, y un conjunto de preguntas (adónde fue ese prompt, quién aprobó este modelo, cuánto gastamos) que ninguna oficina puede responder por sí sola. El argumento de que esta capa media el significado y no se limita a entregar herramientas se desarrolla en las [[critiques-of-ai-in-education|críticas a la IA en la educación]].

Tratar la IA como infraestructura es la respuesta. Significa una capa de servicio compartida, una pasarela que aplica las reglas de la institución a cada petición y telemetría suficiente para ver coste, carga y fallo. La afirmación de la literatura no es que esto sea más barato. Es que convierte a la institución en la parte que decide, lo cual es un tipo de afirmación distinto y más difícil de contrastar.

[[asare-strategic-foresight-ai-readiness-2026|Asare et al. (2026)]] prueban una vía en el lado del estudiantado: en una encuesta a 311 estudiantes universitarios, la prospectiva estratégica se asoció con la preparación en IA a través de la capacidad de transformación digital y, por separado, a través de la agilidad institucional percibida. El modelo de mediación convierte «la institución decide» en un argumento de capacidad medible, aunque su diseño transversal y de autoinforme y su muestra de un solo campus implican que la dirección de la vía sigue sin probarse.

Desde el lado de la docencia, la capa institucional se registra sobre todo como obstrucción. En 31 estudios sobre profesorado universitario de [[language-learning|inglés]], las carencias institucionales produjeron 68 referencias codificadas de frustración de la competencia frente a 51 para el estudiantado. El apoyo institucional explica 23 referencias de satisfacción de la competencia y 5 de relación; una [[educational-policy-ai|política]] poco clara o inexistente es una de las cuatro restricciones que nombra la revisión, junto a una formación que se detuvo en las funciones de las herramientas y un escaso apoyo entre pares. Una institución que no ha decidido se vive como una amenaza para la competencia y no como un permiso retenido, que es el lado del coste de la afirmación de que la infraestructura convierte a la institución en la parte que decide. Los recuentos ponderan la atención en la literatura, no al profesorado ([[lin-contextual-factors-language-teachers-genai-2026|Lin et al., 2026]]).

Una encuesta a 127 docentes de una universidad jordana valoró la falta de suficientes expertos en IA (4,02 en una escala de cinco puntos) por encima de la conectividad y la infraestructura técnica, y los obstáculos del lado de la universidad (3,36) por encima de los del lado del profesorado (3,11). La escasez era de experiencia y provisión de personal —seminarios, desarrollo profesional, competencias de IA en evaluación—, lo que sitúa la capa de asesoramiento dentro de la infraestructura y no a su lado ([[badarneh-obstacles-faculty-ai-jadara-university-2026|Badarneh et al., 2026]]).

Las barreras también varían por rol dentro de la misma institución. [[yang-multi-level-barriers-generative-adoption-2026|Yang et al. (2026)]] encuestaron a 272 personas del personal académico y de servicios profesionales de una universidad del Russell Group y combinaron regresión, modelado de rutas y agrupación semántica. El personal académico de campos no STEM nombraba sobre todo barreras éticas y culturales como la integridad, la dependencia excesiva y la erosión del pensamiento crítico, mientras que el personal de STEM y de servicios profesionales destacaba restricciones institucionales, de gobernanza y de infraestructura; los autores piden apoyo y formación específicos por rol y no orientación genérica.

Los artículos aquí reunidos también amplían lo que cuenta como infraestructura. Dos se ocupan de la inferencia para el chat y la docencia, uno de la oficina de registro y uno de los registros de evaluación. Una vez que la articulación de cursos, el [[learning-analytics|análisis de la carga de trabajo]] y la acumulación de evidencia dependen de embeddings y llamadas a modelos, la trastienda forma parte de la pila tanto como el bastidor de GPU. El argumento es que la infraestructura está allí donde una institución ha delegado silenciosamente una decisión en un modelo.

## Qué está eligiendo en realidad

La infraestructura también empieza con la capacidad del profesorado para usarla. [[natarajan-faculty-readiness-driven-digital-transformation-2026|Natarajan et al. (2026)]] encuestaron a 92 docentes a tiempo completo de la Universidad de Buraimi en Omán, midiendo alfabetización en IA, familiaridad, uso y actitudes. La familiaridad y el uso eran moderados mientras las actitudes eran marcadamente positivas, una brecha de disposición-uso que los autores atribuyen a la experiencia limitada y a la escasa formación específica por rol. Leen la familiaridad como facilidad de uso y las actitudes como utilidad percibida dentro del modelo de aceptación tecnológica; los datos son transversales, de una sola institución y autoinformados.

El campo describe seis formas, no dos. Difieren en quién posee los datos, quién puede cambiar el modelo y quién absorbe el fallo.

**Herramientas externalizadas gratuitas.** El personal o el estudiantado usan el servicio de un proveedor sin coste. [[intelligent-tutoring|AI Tutor]] Pro, de Contact North en Canadá, es el caso más claro: gratuito, anónimo, sin cuenta obligatoria, con modos para el debate, la [[self-assessment|autocomprobación]] y la construcción de guías de estudio. Playlab se sitúa en la misma franja, permitiendo a [[teacher-role|los educadores]] construir aplicaciones basadas en su propio [[curriculum-design|currículo]] mientras el proveedor aloja los modelos. El coste no es cero, sino diferido: sin pista de auditoría institucional, sin control de cuotas y con términos que pueden cambiar sin aviso. Es un lugar defendible para pilotar y un mal lugar para instalarse.

**Puestos en una instancia educativa comercial.** Un distrito o una universidad compra ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education o un espacio comparable. La contratación es rápida, el SSO y una consola de administración vienen incluidos, y el proveedor posee la elección de modelo y la retención. La institución gana integración de identidad y pierde la capacidad de sortear a un proveedor.

**Una plataforma alojada en la institución.** [Amplify GenAI](/aied/resources/amplify-genai/) se despliega en la propia cuenta de AWS de la institución, de modo que los documentos y las conversaciones permanecen en infraestructura que la institución controla mientras el proveedor suministra la aplicación. El piloto de Vanderbilt informó de unos \$3 por usuario al mes con 1.300 usuarios, la mitad de ellos por debajo de \$1 en gasto de tokens. Esta forma compra control de datos sin comprar GPU.

**Una pasarela sobre proveedores mixtos.** Una única puerta de entrada delante de backends locales y comerciales, con cuotas, SSO, registro y enrutamiento regional adjuntos. Fontys la construyó en tres capas; [MindRouter](/aied/resources/mindrouter/) y SPIN implementan variantes. Es la forma que convierte un documento de política en una restricción aplicada, y la que necesita un ingeniero de plataforma y no un responsable de compras.

**Inferencia propia.** GPU, planificadores, servidores de modelos y las personas que los ejecutan. MindRouter en la Universidad de Idaho es el caso de referencia; SPIN en Georgia Tech es la misma apuesta hecha dentro de un centro de HPC. Es la única forma en la que la institución puede responder a una citación judicial, a un regulador o a un cambio de precio de un proveedor sin pedir permiso.

**IA dentro de herramientas que ya ejecuta.** Un tipo de pregunta de Moodle, el socio de IA de una plataforma de debate, una herramienta de [[feedback|retroalimentación]] de ensayos. El esfuerzo organizativo es pequeño y el cambio llega curso a curso, que es también su límite: nada en el centro aprende de ello.

Estas formas se anidan. Una pasarela puede situarse delante de una plataforma alojada; una plataforma alojada puede llamar a un modelo local; una herramienta gratuita puede ser el piloto que no justifica nada de lo anterior. La pregunta útil no es qué forma es mejor, sino qué decisión toma cada forma silenciosamente por usted.

**El valor por defecto real del sector es una licencia en el inquilino de un proveedor.** No todas las instituciones toman la decisión de forma deliberada. [[making-ai-work-for-students-ofs-2026|OfS y Advance HE (2026)]], al estudiar 127 instituciones, encontraron que la mayoría proporciona herramientas a través de licencias existentes de Microsoft 365, con Copilot Chat como la más común, valorada porque su entorno cerrado mantiene los datos institucionales dentro del perímetro de cumplimiento. El personal de instituciones sin licencias recurría a herramientas gratuitas más potentes, a veces con datos del estudiantado, y las personas participantes advirtieron que el nivel gratuito o barato de hoy se convierte en la subida de precio no presupuestada de mañana.

## La capa de pasarela

Tres implementaciones describen ahora el mismo movimiento arquitectónico con una consistencia inusual.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts y Suilen]], en Fontys ICT, separan un frontend al estilo de ChatGPT vinculado a la identidad institucional, un núcleo de enrutamiento que aplica presupuestos y restricciones regionales, y una capa de proveedores de modelos locales y comerciales. Seis meses y 300 usuarios después, un tope mensual de \$500 nunca se había superado, y cada sesión se abría con una ficha de modelo que nombraba capacidades, región de alojamiento, coste y alternativas.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] lleva la misma idea a la planificación. Las peticiones se ponderan por rol ([[administrator|administración]] 10, profesorado 5, personal 2, estudiantado 1) mediante Weighted Deficit Round Robin, y la selección del backend añade puntuaciones blandas por latencia, carga y preferencia del administrador. La pasarela guarda el registro de auditoría y mide energía además de tokens.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN en Georgia Tech]] hace explícita la separación en la frontera de la API: LiteLLM y PostgreSQL en una máquina virtual solo de CPU, vLLM y Triton en nodos de GPU dentro de Slurm, con el host, el puerto y la clave del backend resueltos desde la base de datos en el momento de la petición. Sustituir un modelo se convierte en una actualización de la base de datos invisible para los clientes.

Las diferencias son instructivas. Fontys gobierna una cartera de múltiples proveedores, MindRouter gobierna capacidad compartida escasa y SPIN gobierna la inferencia en un planificador por lotes diseñado para terminar trabajos. Las tres convergen en una afirmación: la superficie de la API es el contrato, y el modelo que hay detrás es reemplazable.

## El servicio es una política, no un benchmark

Un servicio compartido de IA generativa en el campus ensamblado con componentes abiertos resultó viable en un único servidor de cuatro GPU, pero la precisión nominal del modelo ocultaba diferencias en cobertura de respuestas, abstención y retraso del servicio. [[elger-usc-aihub-design-empirical-characterization-2026|Elger et al. (2026)]] documentan USC AIHub y sondean su pila de servicio en éxito de tareas, latencia, recuperación y anclaje visual. La generación directa de código superó a un flujo de trabajo agéntico en tareas pequeñas de HumanEval, y la recuperación ayudó principalmente cuando los documentos subidos cubrían la pregunta. Los autores insisten en que la gobernanza, la privacidad y el impacto educativo quedan fuera del piloto.

[[rodenbeck-purdue-on-prem-genai-inference-2025|Los dos servicios de Purdue]] superaron los 1000 usuarios con más de 10 modelos de [[open-source|código abierto]] por unos \$100.000 en hardware, con alrededor del 40% activo mensualmente. La decisión que importa es que el equipo mantuvo Ollama en lugar de vLLM pese a la ventaja de rendimiento de 4-5x de vLLM, porque apoyar muchos modelos importaba más que la velocidad bruta para una comunidad que quiere probar cosas.

La prueba de carga de SPIN da la otra mitad del cuadro. Frente a un motor simulado a 1000 peticiones concurrentes por segundo, una máquina virtual de pasarela de 8 vCPU alcanzó el 76% de la tasa agregada ideal, mientras que el metal desnudo con 8 trabajadores alcanzó el 98%. La capa de proxy es barata hasta que deja de serlo, y el umbral es medible en lugar de misterioso.

Ninguno de los dos resultados se generaliza en una regla. Establecen que el rendimiento, la amplitud de modelos y la simplicidad operativa se compensan entre sí, y que la compensación debe hacerse deliberadamente en lugar de heredarse de los valores por defecto de un proveedor.

## El borde cambia el argumento

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar e Iqbal]] describen una alternativa a escala escolar: un escritorio o mini PC reacondicionado con una GPU de gama básica, que aloja un modelo de entre 1B y 13B parámetros, a un coste indicativo de varios cientos a varios miles de dólares australianos por servidor. Su caso económico es una [[k-12|escuela]] de 400 estudiantes que no puede absorber los costes acumulativos de las API en la nube a través de las aulas. Su honestidad es la admisión de que no existe una comparación integral del coste del ciclo de vida, así que el ahorro es una hipótesis y no un hallazgo.

A escala de curso, [[on-premises-rag-tutoring-business-education-2026|CourseChat]] muestra la misma lógica bajo una restricción distinta: un modelo de producción de 8B mantenido frente a candidatos mayores que no superaron un umbral de latencia para el aula. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón e Iza]] cumplieron un objetivo de mediana de 5 segundos con 3,57 s pero lo incumplieron en p95 con 6,47 s, y atribuyeron aproximadamente el 96% del tiempo de extremo a extremo a la generación.

Ejecutar en local cambia la pregunta sobre la privacidad de contractual a física, y no la responde. Un despliegue local con registro completo de prompts sigue siendo un sistema de retención; lo que cambia es a quién se puede obligar a entregarlo.

## La trastienda también es infraestructura

La preparación del profesorado puede no ser el cuello de botella cuando la pila tecnológica no está. [[gorbunova-barriers-artificial-intelligence-adoption-instructors-2026|Gorbunova et al. (2026)]] encuestaron a 105 formadores de TI de tres universidades de Kazajistán sobre competencia en IA, beneficios percibidos, barreras y preparación. La competencia autoevaluada y la utilidad percibida eran altas, pero la competencia no mostraba prácticamente ninguna relación con la preparación para la integración. La deshonestidad académica estudiantil, la falta de software con licencia, las preocupaciones de privacidad y los resultados poco fiables dominaban. Los autores piden infraestructura segura y reglas claras y no más formación básica en habilidades, al tiempo que señalan la muestra por conveniencia y el único ítem de competencia autoinformada.

Las barreras de adopción en las escuelas primarias se pueden ordenar, y las técnicas van primero. [[gabia-ranking-challenges-adoption-elementary-education-2026|Gabia (2026)]] aplicó un método difuso mejor-peor a once retos extraídos de la literatura de primera infancia y de adopción, pidiendo a seis especialistas de una universidad estatal filipina que los compararan por pares. La generalizabilidad de la minería de datos, la fiabilidad del aprendizaje automático no supervisado y semisupervisado y el coste computacional superaron a la preparación de los educadores; siguieron la calidad de los datos, la durabilidad y el sobreajuste. El autor lee la adopción como un problema de gobernanza de datos moldeado por las normas de privacidad para menores y una infraestructura institucional escasa. Los pesos son específicos del contexto y reflejan el propio grupo de expertos.

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos y Borchers]] sostienen que el lugar consecuente de la [[ai-education|educación con IA]] no es la ventana de chat, sino la oficina de registro, la de tutoría académica y el comité de currículo. Sus ejemplos son embeddings y no conversaciones: vectores de cursos aprendidos de historiales de matrícula, traducción automática entre los espacios vectoriales de dos instituciones y canalizaciones de etiquetado que asignan recursos abiertos a un estándar.

Las cifras son concretas. La predicción de transferencia basada en embeddings validó 65 articulaciones existentes y ahora se pilota con 59 instituciones y cuatro sistemas de [[higher-ed|educación superior]]. Las horas de crédito explicaron solo el 6% de la varianza en la carga de trabajo percibida, mientras que las características de actividad del LMS explicaron el 36%. El etiquetado colaborativo con IA redujo el tiempo en alrededor del 50% pero redujo la exactitud en un 35%.

El hallazgo sobre la adopción es el que deberían retener quienes planifican infraestructura. En un experimento 2×2, ocultar las recomendaciones atípicas de baja confianza elevó la aceptación y la productividad de la administración, mientras que pedir a las personas usuarias que marcaran las recomendaciones bajó la aceptación a menos que se mostraran los valores atípicos. Un recomendador más preciso puede fracasar por cómo se presenta su salida, lo que convierte el diseño de la interfaz en parte de la infraestructura y no en un acabado.

## La evaluación como problema de fontanería

Un marco orientado a servicios puede hacer funcionar la evaluación adaptativa dentro de un sistema de gestión del aprendizaje sin bloquear juntos la analítica, la retroalimentación y la asignación de tareas. [[hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026|Hadyaoui y Cheniti-Belcadhi (2026)]] describen SOFIA, que separa la predicción, la asignación de tareas, la retroalimentación y el manejo de excepciones detrás de una pasarela y prioriza las tareas según la brecha entre competencia y dificultad. En una evaluación con 250 estudiantes de grado en un curso en línea de Python y cohortes simuladas, informó de una mayor precisión de la brecha de aprendizaje que las líneas base, además de ganancias en compromiso, precisión de tareas y retención. La precisión dependía en parte de datos simulados. Un solo curso limita la transferencia.

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] sostiene que la evidencia necesaria para interpretar el aprendizaje ya existe pero está fragmentada entre sistemas que no pueden leerse entre sí. Su marco tiene seis capas funcionales, tres fronteras inferenciales que limitan lo que una instantánea puede sostener y siete requisitos de gobernanza, incluidos la auditabilidad, la estimación de la incertidumbre y la anulación humana. Es un marco y no un despliegue, y los autores lo dicen.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] aporta el caso más estrecho: un modelo de razonamiento local que elimina la cuestión de [[privacy|FERPA]] sobre enviar trabajos de estudiantes a un proveedor en lugar de gestionarla. Juntos sugieren que la infraestructura de evaluación no es una función de una plataforma de aprendizaje, sino un problema separado con su propio modelo de datos y sus propios modos de fallo. Este es el nivel de infraestructura de los [[learning-environments-as-systems|entornos de aprendizaje como sistemas]]: la capa que decide si una herramienta a nivel de curso puede sostenerse en absoluto.

## Coste, latencia y el problema de la visibilidad

El tema recurrente en las implementaciones es que el coste y la latencia solo se vuelven visibles cuando alguien los instrumenta. La cifra de \$100.000 en hardware de Purdue es una cifra de capital con un coste de personal no declarado. El benchmark de la pasarela de SPIN acota la sobrecarga del proxy y no dice nada sobre la latencia de extremo a extremo. La contabilidad energética de [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] informa de unos 9,4 kW de consumo normal frente a un pico observado de 14,1 kW y un máximo teórico de 22,1 kW, y 872.997.430 tokens en una ventana de 17 días implican entre \$82.843 y \$251.806 de ahorro anual frente a equivalentes comerciales a los precios del artículo.

Las plataformas alojadas a escala de distrito informan del mismo tipo de aritmética: PSD401 AI Studio afirma un coste por token entre un 67 y un 90% menor que las alternativas comerciales. Ninguna de estas cifras es comparable entre instituciones sin el mismo denominador. Lo que es comparable es la práctica de medir siquiera.

## La soberanía tiene una dimensión de equidad

Una pasarela puede enrutar hacia un modelo local que trata mal el idioma de la institución, y el silencio resultante no es neutro. El argumento de la infraestructura y el de la [[digital-divide|brecha digital]] se encuentran aquí: las instituciones con clústeres y personal ganan capacidad, y las que no los tienen absorben lo que el proveedor ofrezca al precio que el proveedor fije. Las versiones gratuitas son genuinamente útiles y genuinamente frágiles, lo que hace que tratarlas como una estrategia permanente sea una decisión sobre qué instituciones reciben servicio.

**La infraestructura también media el significado.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner y Brezovec (2026)]] tratan la IA generativa como una infraestructura mediadora del significado que reformatea prompts, [[rubrics|rúbricas]], retroalimentación y géneros en formas comunicativamente plausibles, de modo que la contratación y la auditoría tienen que preguntar qué estilos comunicativos reconoce un sistema, qué ayuda normaliza y si las expectativas sobre ritmo y pulido derivan más rápido que el apoyo.

## Implicaciones para la práctica

El apoyo institucional puede importar menos por la exposición que por las aspiraciones del estudiantado. [[sumra-institutional-support-students-interest-mediating-2026|Sumra et al. (2026)]] desarrollaron y validaron escalas y luego probaron un modelo estructural con una muestra independiente de estudiantes de secundaria pública en un sistema de administración central. Basándose en la teoría de la autodeterminación, el modelo no encontró una ruta directa significativa del apoyo institucional al interés una vez incluidas las aspiraciones, mientras que la ruta indirecta a través de las aspiraciones era significativa. El género no moderó la relación, aunque las estudiantes mujeres declararon un interés global ligeramente superior. Los datos son transversales y autoinformados de un solo sistema.

La alta dirección puede empezar por nombrar la forma en la que está realmente cada unidad. Las seis formas difieren en quién custodia los datos y quién absorbe los fallos, y la mayoría de las instituciones están en varias a la vez: un inquilino para el personal, una herramienta gratuita en un departamento, una plataforma alojada en otro. Un inventario de una página con lo que está en uso, adónde van los datos y quién puede cambiar el modelo es más útil que un documento de estrategia que describe una sola de ellas.

El liderazgo de TI y de la biblioteca puede hacer de la pasarela el lugar donde se aplica la política. Fontys, MindRouter y SPIN convergen en el mismo contrato: una única superficie de API, cuotas por usuario, integración de identidad, enrutamiento regional y una ficha de modelo mostrada antes de que salga la petición. Una regla que vive en un PDF y una regla que vive en un enrutador son objetos distintos, y solo la segunda se sostiene cuando aparece un modelo nuevo.

El personal de finanzas y de compras puede instrumentar el coste antes de elegir proveedor. La licencia por asiento, las plataformas alojadas y las pasarelas medidas recompensan formas de uso distintas, y la única manera de saber cuál es más barata es medir tokens, usuarios activos y carga punta. El servicio de Purdue llegó a unos 1000 usuarios con aproximadamente \$100.000 de hardware; un piloto alojado informa de unos \$3 por usuario al mes. Esas cifras no son comparables sin el mismo denominador.

Los centros de enseñanza y aprendizaje pueden tratar los pilotos en niveles gratuitos como lo que son: pilotos. Las herramientas gratuitas son la razón por la que muchos educadores pueden probar algo, y vienen sin rastro de auditoría, sin cuota y con condiciones que pueden cambiar. Un piloto que funciona debería pasar a una forma que la institución pueda gobernar.

Quienes dirigen escuelas sin centro de datos pueden aun así ejecutar un modelo local. Un escritorio reacondicionado con una GPU de gama de entrada aloja un modelo pequeño para un edificio, y la ganancia de privacidad es física y no contractual. Sigue siendo un sistema de retención, así que el registro y el acceso siguen siendo decisiones de diseño.

Quienes dirigen departamentos pueden mirar más allá de la ventana de chat. La articulación de cursos, la analítica de carga docente, el etiquetado y los registros de evaluación son donde las instituciones ya han delegado decisiones en un modelo, y esos sistemas necesitan la misma gobernanza que un chatbot, normalmente con menos escrutinio.

## Concepciones erróneas

**«Lo local es más barato.»** La cuota de licencia desaparece y aparecen el hardware, la energía, la refrigeración y el personal. El servicio de Purdue costó unos \$100.000 en hardware antes de que nadie cobrara por ejecutarlo, y el personal es la parte que no se reduce.

**«Una pasarela es solo un proxy.»** Un proxy reenvía. Una pasarela decide qué modelo, qué región, qué presupuesto, qué usuario, qué se registra y qué se le dice a la persona usuaria antes de que pulse enviar.

**«Local significa privado.»** La localidad cambia a quién se puede citar judicialmente para obtener los datos, no si se retienen. El registro de auditoría, el almacenamiento de prompts y el acceso de administración son decisiones de diseño, y un despliegue local con registro completo sigue siendo una superficie de vigilancia.

**«Comprar GPU es la estrategia.»** La capacidad sin planificación, cuotas y soporte se convierte en una cola. Los casos exitosos describen gobernanza y operaciones al menos tanto como hardware.

**«El problema de la IA es el chatbot.»** La mayor parte del valor institucional descrito en esta literatura está en la articulación, el análisis de la carga de trabajo, el etiquetado y los registros de evaluación, donde ningún estudiante abre una ventana de chat.
