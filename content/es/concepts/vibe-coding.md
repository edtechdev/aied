---
connected_resources: [vibes-diy, vibe-coding-center, agentic-builds, vibe-coded-classroom-examples]
title: "Vibe coding"
created: "2026-09-08T01:30:00-04:00"
type: concept
foundations: [agentic-ai, ai-literacy, computational-thinking, human-ai-collaboration, teacher-role]
technology: [generative-ai, llm, prompt-engineering]
audience: [instructors, curriculum designers, researchers, software developers]
level: [higher ed, k 12]
confidence: high
discipline: [cs education, writing education]
connected_concepts: [generative-ai, llm, prompt-engineering, cs-education, computational-thinking, writing-education, agentic-ai, human-ai-collaboration, ai-literacy, teacher-role, cognitive-offloading]
connected_articles: [vibe-coding-writing-cs-achievement-2026, gaide-vibe-coding-k12-teachers, vibe-coding-programming-process-visualizer, caee-vibe-coding-simulation-development-engineering-education-2026, prompt-problems-nl-programming-mistakes, reshaping-cs-education-genai, zimmer-ai-intrapreneurship-faculty-innovation-2026, vibe-coding-design-diversity-2026, ho-invariant-core-faculty-development-2027, lin-teacher-vibe-coding-uncertainty-2026, parlant-teachers-as-makers-genai-2026, code-to-learn-genai-artifact-construction-2026, tian-vibe-coding-scoping-review-2026, motin-ai-tools-software-engineering-2026]
updated: "2026-12-17T04:24:11-05:00"
translation_of: "concepts/vibe-coding"
source_updated: "2026-12-16T17:44:59-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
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
    date: "2026-11-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Vibe coding** — construir software pidiendo iterativamente a un [[llm|modelo de lenguaje grande]] y juzgando el comportamiento resultante, sin leer ni editar directamente el código fuente subyacente. Popularizado por Andrej Karpathy en 2025 como el flujo de trabajo en el que uno «olvida que el código existe», el vibe coding es la realización nativa de LLM de la programación en lenguaje natural y el desarrollo por parte de usuarios finales —encuadres que ahora se tratan como sinónimos—, en la que la prosa se convierte en la interfaz de programación principal.

## Preguntas para reflexionar

- El encuadre original de Karpathy decía que uno debería «olvidar que el código existe». Antes de seguir leyendo, pregúntese: ¿no ver el código es una ventaja (rebaja las barreras) o un riesgo (no puede verificar ni arreglar lo que no ve)? ¿Qué implica la respuesta para quién debería poder hacer vibe coding?
- La investigación sobre quién tiene éxito en el vibe coding encontró que el [[cs-education|rendimiento tradicional en informática]] sigue prediciendo el éxito incluso cuando la persona usuaria nunca toca el código. Si eso le sorprende, ¿qué habilidad oculta podría estar construyendo la formación en informática que la prosa por sí sola no captura?
- El mismo estudio encontró que la habilidad de escritura predice el rendimiento en vibe coding en gran medida *porque* produce prompts de mayor calidad. Si el prompting es de verdad el cuello de botella, ¿la solución correcta es [[prompt-engineering|enseñar a la gente a promptear mejor]] o rediseñar las herramientas para que exijan menos habilidad de prosa?
- El vibe coding se celebra a menudo por convertir a «cualquiera» en desarrollador. Pero si tanto la habilidad de escritura como el conocimiento de informática moldean los resultados, ¿el vibe coding amplía el acceso a construir software o simplemente traslada la barrera de habilidad del código a la prosa?
- Algunos desarrolladores distinguen el vibe coding «puro» (no leer nunca el código) de la programación asistida por IA en la que uno revisa y edita lo que escribió el modelo. ¿Dónde cree que es más probable que ocurra el aprendizaje genuino —frente a la [[cognitive-offloading|dependencia excesiva]]—, y por qué?

## Introducción

El vibe coding describe un estilo de interacción que habilitan las plataformas de desarrollo integradas con LLM (Replit, Lovable, Cursor y otras): la persona usuaria especifica un programa en lenguaje natural, el modelo genera un sistema funcional, y la persona usuaria itera según el comportamiento observado en lugar de editar el código fuente. El término lo acuñó el cofundador de OpenAI Andrej Karpathy en febrero de 2025 para capturar la experiencia de depender del modelo hasta tal punto que «el código» se desvanece de la conciencia. El vibe coding se sitúa en la convergencia de varias líneas: es [[generative-ai|IA generativa]] aplicada a la [[cs-education|programación]], una forma extrema de trabajo guiado por [[prompt-engineering|prompts]], una instancia concreta de [[human-ai-collaboration|colaboración humano-IA]] y la ruta más clara hasta ahora para que [[teacher-role|quienes no programan]] y las personas usuarias finales construyan su propio software (desarrollo por parte de usuarios finales).

También tiene raíces profundas. La idea de programar en lenguaje ordinario es muy anterior a los LLM: desde la aspiración de COBOL de ser «un sistema de programación en lengua inglesa para programadores no profesionales», pasando por la programación literaria de Donald Knuth, hasta la investigación sobre programación en lenguaje natural con subconjuntos restringidos del inglés. Solo con los LLM se volvió factible mapear instrucciones genuinamente conversacionales y poco especificadas a código ejecutable. El vibe coding es la variante concreta en la que la persona usuaria no inspecciona ni edita deliberadamente el código generado, y se apoya por completo en el prompting iterativo y la evaluación del comportamiento.

## Definir el constructo: vibe coding «puro» frente a vibe coding con código visible

La definición del vibe coding sigue en flujo. Algunos usan el término en sentido amplio para referirse a cualquier programación guiada por IA; otros insisten en que se refiere estrictamente a «construir software con un LLM sin revisar el código que escribe». Google Cloud distingue una versión «pura» sin código (coherente con la definición de Karpathy) de una versión en la que la persona usuaria entiende y refina el código generado. Esta distinción importa para la [[research-methods-aied|investigación]]: un estudio controlado de la competencia en vibe coding exige un constructo bien definido. El estudio de CHI 2026 sobre los predictores de la competencia en vibe coding se dirigió deliberadamente a la variante «pura», sin código: los participantes no podían ver ni editar el código generado, así que el rendimiento medido reflejaba solo la capacidad de especificar, refinar y depurar comportamiento mediante prosa y salida observada (véase [[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al.]]).

## Quién tiene éxito en el vibe coding: la evidencia

Un estudio transversal preregistrado (N = 100 estudiantes de educación superior) aporta la primera evidencia controlada a nivel de participante sobre qué habilidades predicen el éxito en vibe coding. Tanto la [[writing-education|competencia en comunicación escrita]] (r = 0,29) como el rendimiento en informática (r = 0,39) predijeron significativamente el rendimiento en tareas de vibe coding orientadas a GUI y validadas por especialistas, y el rendimiento en informática siguió siendo significativo tras controlar habilidades cognitivas generales de dominio (r parcial = 0,281). En un modelo conjunto, el rendimiento en informática aportó aproximadamente el doble de varianza única que la habilidad de escritura, pero ambas añadieron valor predictivo independiente. De forma crítica, la calidad del prompt calificada por personas medió en el vínculo escritura→rendimiento, lo que aporta evidencia de proceso de respuesta de que la prosa clara opera produciendo mejores prompts. Como el entorno ocultaba el código fuente, el conocimiento de informática solo podía ayudar de forma indirecta (mediante la descomposición del problema, el pensamiento algorítmico y los modelos mentales del flujo de control), así que los autores sostienen que su estimación del efecto de la informática es un *límite inferior* para la programación asistida por IA en la que la persona usuaria también puede editar el código directamente ([[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al., 2026]]).

Una revisión de alcance guiada por PRISMA de Tian (2026) sintetizó 37 estudios y encontró que la base de evidencia es reciente y estrecha: solo 13 usaban el término vibe coding, 33 aparecieron en 2025 o 2026 y 24 involucraban a estudiantes de grado ([[tian-vibe-coding-scoping-review-2026|Tian, 2026]]). El estudiantado solía apoyarse en prompts orientados a la depuración, pruebas de casos comunes y ciclos cortos de edición y ejecución, mientras que la interacción exploratoria, rica en especificaciones y evaluativa se asociaba con un mejor rendimiento; la revisión pide indicaciones de planificación, andamiaje adaptativo, tareas de doble modalidad y evaluación con el proceso visible.

## El vibe coding como desarrollo de usuarios finales y herramientas para el profesorado

Una de las grandes promesas del vibe coding es que permite a quienes no programan —incluidos [[teacher-role|docentes]] y especialistas de dominio— construir su propio software, una forma de desarrollo por parte de usuarios finales propia de la era de los LLM. Un [[gaide-vibe-coding-k12-teachers|estudio del marco GAIDE]] mostró a docentes de [[k-12|K-12]] (no programadores) usando vibe coding en un taller de ocho semanas para crear herramientas de aprendizaje impulsadas por IA, lo que elevó su [[ai-literacy|alfabetización en IA]] y demostró el «aprender creando» como modelo de desarrollo profesional. En [[higher-ed|educación superior]], un docente construyó rápidamente un [[vibe-coding-programming-process-visualizer|visualizador del proceso de programación a partir de registros de actividad del IDE]] mediante vibe coding en cuestión de días, haciendo visibles los procesos de programación del estudiantado para la docencia y la revisión de [[academic-integrity|integridad académica]]. Estos casos sitúan el vibe coding no solo como una habilidad de [[learners|quien aprende]], sino como una capacidad de autoría que [[educational-development|reconfigura quién puede crear tecnología educativa]].

Un estudio comparativo de pensamiento en voz alta pidió a 15 docentes en formación, 13 docentes en ejercicio y 10 personas expertas en programación que construyeran una aplicación web educativa en 30 minutos, y luego rastreó cómo gestionaba cada grupo la incertidumbre ([[lin-teacher-vibe-coding-uncertainty-2026|Lin y Zou, 2026]]). Los tres grupos recorrieron en bucle el planteamiento del problema, el desarrollo y la verificación, pero redujeron la incertidumbre de forma distinta, y sus artefactos divergieron en consecuencia.

- **El profesorado en ejercicio automatizó rutinas que ya conocía.** Las comprobaciones semanales de lectura y las fichas para tableta eran problemas familiares, así que sus artefactos sustituyeron sobre todo la práctica existente: 8 de 13 cayeron en la categoría de sustitución.
- **El profesorado en formación planteó desde principios pedagógicos.** Sus proyectos construyeron con más frecuencia algo nuevo, con amplificación en 9 de los 15 casos y transformación en 1.
- **Las personas expertas trabajaron de forma estructural en lugar de esforzarse más en el prompting.** Ejecutaron sondas de capacidad acotadas, hicieron preguntas de aclaración al modelo, descompusieron el artefacto en módulos comprobables y automatizaron verificaciones.

- **Los artefactos creados por el profesorado pueden ser el currículo, y no solo una herramienta para él.** Un artículo de posición documenta cinco artefactos de navegador de [[open-source|código abierto]] construidos con IA para filosofía, derecho, física y matemáticas, y sostiene que la predicción junto con la explicación —y no la manipulación sola— es lo que demuestra comprensión ([[parlant-teachers-as-makers-genai-2026|Parlant, 2026]]).

Esa diferencia refleja la base de conocimientos que aportó cada grupo, no un déficit de habilidad. Por eso los autores sostienen que la preparación docente debería integrar la experiencia [[pedagogy|pedagógica]], contextual y técnica en lugar de limitarse a formar la habilidad de prompting.

**La autoría es una decisión de evaluación, no solo un relato de acceso.** [[ho-invariant-core-faculty-development-2027|Ho (2026)]] extrae la consecuencia: si los artefactos ya no evidencian el pensamiento que debían suscitar, la [[assessment|evaluación]] tiene que capturar el proceso, y la evidencia del proceso exige una observación prolongada que una plantilla escasa no puede aportar. Una herramienta construida por el profesorado puede incorporar las decisiones pedagógicas, el [[scaffolding|andamiaje]] y el aliento que un producto comprado no incorporará, lo que devuelve el juicio de diseño a quien juzga el aprendizaje.

La intervención fue una [[sociocultural-learning|comunidad de práctica]] de seis meses y no la herramienta, con ocho docentes de [[primary-education|primaria]]: cinco miembros fundadores que se sumaron primero y tres miembros adicionales que se incorporaron por invitación de sus pares. El cambio que describen los autores es de identidad y no de técnica, de curador a creador, y el progreso visible ocultaba un retrabajo intenso: una docente corrigió su aplicación más de 100 veces mientras esta seguía pareciendo igual ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]).

## Homogeneización del diseño: acceso sin diversidad

La promesa de desarrollo de usuarios finales del vibe coding tiene que ver con quién puede construir, no con qué se construye. En un despliegue de curso, 73 estudiantes que construían sitios para negocios distintos en una misma plataforma de vibe coding produjeron alrededor de una docena de diseños distintos, y la autoría percibida no se correspondía con la originalidad medida ([[vibe-coding-design-diversity-2026|Boussioux et al. (2026)]]). Bajar la barrera para construir puede estandarizar el resultado: un coste que la promesa de acceso no anuncia.

## Aprendizaje, agencia y el riesgo de dependencia excesiva

El vibe coding reabre preguntas centrales sobre qué se aprende cuando la IA automatiza la implementación. Como la persona usuaria no lee el código, debe confiar en el comportamiento del modelo, lo que convierte el vibe coding en un caso de alto riesgo de la tensión entre la [[agency|agencia]] y la [[cognitive-offloading|dependencia excesiva]] que recorre la programación asistida por IA. Los currículos están respondiendo al pasar de enseñar a implementar a enseñar a dirigir, verificar y auditar artefactos generados por IA (véanse [[reshaping-cs-education-genai|la reconfiguración de la informática de grado]] y la [[agentic-ai|ingeniería de software agéntica]]). El vibe coding también cambia la posición epistémica de quien aprende: el éxito depende menos de escribir código que de expresar la intención con precisión y evaluar el comportamiento frente a los objetivos, competencias más cercanas al [[computational-thinking|pensamiento computacional]] y a la escritura estructurada que al dominio tradicional de la sintaxis.

¿Qué debería contar como trabajo del estudiantado cuando el objetivo de aprendizaje es la [[physics-education|física]]? En una prepublicación conceptual, [[code-to-learn-genai-artifact-construction-2026|Gousopoulos]] propone que el estudiantado de [[secondary-education|secundaria superior]] especifique las relaciones de un modelo, delegue la generación del código y compruebe el resultado contra el conocimiento del dominio. El profesorado podría evaluar una predicción, la prueba que eligió el estudiante y su explicación de una discrepancia. Si esto desarrolla una comprensión transferible sigue sin comprobarse.

Un segundo límite aparece en la propia construcción: eliminar la barrera de la programación puede dejar intacta la carga de diagnóstico. Dos estudios de caso de ingeniería hicieron que un docente construyera [[simulation|simulaciones]] web funcionales de un sistema de gestión térmica de baterías y de tres protocolos ARQ pidiendo a Gemini en lenguaje llano en unas pocas horas ([[caee-vibe-coding-simulation-development-engineering-education-2026|Tarasak et al. (2026)]]). Un error de paquete duplicado sobrevivió entonces a prompts repetidos, incluido uno que enunciaba el comportamiento requerido. Solo se corrigió cuando el docente razonó desde el comportamiento del protocolo hasta un intervalo de tiempo de espera insuficiente, un parámetro que la interfaz nunca exponía. No se midió el efecto de ninguna de las dos simulaciones sobre el aprendizaje, así que el relato establece viabilidad y no eficacia.

## Conexiones con conceptos relacionados

El vibe coding conecta de forma natural con la [[prompt-engineering|ingeniería de prompts]] (la calidad del prompt es el mecanismo del desarrollo guiado por prosa), con la [[cs-education|enseñanza de la informática]] (como el dominio donde más se usa y más se discute la técnica), con el [[computational-thinking|pensamiento computacional]] (el modelado mental que predice el éxito incluso sin acceso al código), con la [[writing-education|enseñanza de la escritura]] (la escritura convertida en habilidad de programación) y con la [[agentic-ai|IA agéntica]] (dirigir un modelo hacia un artefacto en lugar de construirlo a mano). También se cruza con la [[ai-literacy|alfabetización en IA]] y el [[teacher-role|rol docente]], ya que la capacidad de construir las propias herramientas cambia lo que pueden hacer docentes y estudiantes. Por último, plantea preguntas de [[academic-integrity|integridad académica]] y de evaluación idénticas a las que plantea la generación de código por IA en toda la educación en informática.

Un estudio de caso a nivel de facultad aporta la capa organizativa. [[zimmer-ai-intrapreneurship-faculty-innovation-2026|Zimmer (2026)]] describe el *intraemprendimiento con IA* —educadores que construyen sus propias herramientas en lugar de esperar la compra institucional—, incluida una autora que no programa y que usa Claude Code para construir un comprobador de 321 enlaces de curso. Los facilitadores decisivos fueron organizativos y no técnicos: la discrecionalidad sobre el trabajo, los reconocimientos y la disponibilidad de tiempo, esta última descrita como la más obviamente deficitaria en los entornos académicos y minada por la promoción y la titularidad. La seguridad se quedó con la advertencia sobria: un prototipo que funciona no es uno revisado, y el despliegue en el aula hecho con vibe coding añade una pasada de revisión antes de manejar datos del estudiantado y una conexión con el LMS.

## Implicaciones para la práctica

**Para el profesorado y la formación docente**

- Enseñe explícitamente la diferencia entre vibe coding puro y con código visible, y exija el segundo para cualquier cosa que vaya a manejar datos del estudiantado. La distinción es un hábito enseñable y no una sutileza [[philosophy-of-ai-in-education|filosófica]].
- Mantenga un hilo real de programación junto al trabajo de vibe coding, porque el rendimiento en informática aportó cerca del doble de varianza predictiva única. Tratar la especificación en lenguaje natural como sustituto completo descarta el predictor más fuerte.
- Haga que el estudiantado evalúe el artefacto de forma conductual *y* inspeccione el código de todo lo que despliegue. Leer código generado es una habilidad de revisión, y no es automática para quien sabe escribir prompts.

**Para quienes desarrollan y quienes administran**

- Ejecute una pasada de revisión de seguridad en cualquier herramienta hecha con vibe coding antes de que toque expedientes del estudiantado, en línea con el hallazgo del 55% de código seguro.
- Presupueste la homogeneización: si varias personas del equipo hacen vibe coding de la misma clase de herramienta a partir de los mismos valores por defecto, espere resultados similares y planifique cómo se logrará la diferenciación de forma deliberada.
- Prefiera flujos con código visible para las herramientas que se van a mantener y reserve el vibe coding puro para prototipos desechables.

**Para quienes investigan**

- Informe de la condición de vibe coding (puro frente a código visible) junto con los resultados, y use tareas orientadas a interfaz gráfica validadas por especialistas en lugar del [[self-report-measures|éxito autoinformado]], para que los resultados sean comparables entre estudios.
- Mida la diversidad de los artefactos, y no solo su número o el de personas que los construyen, si se está poniendo a prueba el argumento del acceso.

## Concepciones erróneas

**«El vibe coding baja la barrera de habilidad, así que es sobre todo cuestión de escribir bien.»** La competencia en comunicación escrita ayuda y no sostiene el resultado por sí sola. En un estudio transversal prerregistrado (N = 100 estudiantes de educación superior), tanto la [[writing-education|competencia en comunicación escrita]] (r = 0,29) como el rendimiento en informática (r = 0,39) predijeron significativamente el desempeño en tareas de vibe coding orientadas a interfaz gráfica y validadas por especialistas, y en un modelo conjunto el rendimiento en informática aportó alrededor de **el doble de varianza única** que la habilidad de escritura, mientras ambas conservaban valor predictivo independiente. La barrera se ha movido, no ha desaparecido, y una parte sigue siendo técnica.

**«Como ahora cualquiera puede construir software, lo que se construya será más diverso.»** El acceso y la diversidad son resultados distintos, y el acceso puede incluso comprimir el segundo. La evidencia sobre homogeneización del diseño describe exactamente ese patrón: una población más amplia de personas que construyen a partir de los mismos modelos, las mismas convenciones de componentes y los mismos valores por defecto de prompting tiende a diseños convergentes. Democratizar la autoría no diversifica automáticamente los artefactos.

**«El vibe coding "puro" es lo que significa el término, así que la distinción da igual.»** Importa para la evaluación y para la seguridad. En el vibe coding puro, la persona deliberadamente no inspecciona ni edita el código generado y se apoya por completo en el prompting iterativo y la evaluación conductual; el trabajo con código visible es aquel en el que la persona lee lo que se produjo. Son actividades distintas con perfiles de error distintos, y un estudio de una no autoriza afirmaciones sobre la otra.

**«Si la aplicación funciona, el código generado está bien.»** Que funcione es una prueba débil. El análisis de Veracode de 2025 encontró que solo el 55% del código generado por IA era seguro, así que las herramientas de aula hechas con vibe coding siguen necesitando una pasada de revisión antes de manejar datos del estudiantado o de conectarse a cualquier sistema que merezca protección. La evaluación conductual confirma los caminos que la persona ejercita por casualidad y no dice nada de los que no ejercita.
