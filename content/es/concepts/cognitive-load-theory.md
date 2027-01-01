---
title: "Teoría de la carga cognitiva"
created: "2026-12-11T11:40:00-05:00"
updated: "2026-12-25T18:20:39-05:00"
source_updated: "2026-12-21T06:13:49-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
translation_of: concepts/cognitive-load-theory
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **La teoría de la carga cognitiva**: una explicación de la instrucción construida sobre una sola restricción. La memoria de trabajo solo sostiene unos pocos elementos nuevos a la vez, mientras que la memoria de largo plazo guarda esquemas que permiten a una persona experta tratar muchos elementos como uno solo. La instrucción que sobrecarga la memoria de trabajo impide la construcción de esquemas que pretende provocar. La teoría importa en la [[ai-education|educación con IA]] porque separa dos cosas que una herramienta puede hacer al mismo tiempo: eliminar el trabajo que estorbaba y eliminar el trabajo que era el objetivo.

> **Una advertencia sobre la base de evidencia.** La teoría de la carga cognitiva ha recibido críticas por motivos conceptuales y metodológicos. Sus tres tipos de carga no pueden distinguirse antes de la instrucción, lo que permite explicar cualquier resultado a posteriori, y sus supuestos de aditividad y de medición no están respaldados. La mayoría de los estudios mide la carga con una única autovaloración. Las tareas de laboratorio en que se apoya la teoría son breves, y varios de sus hallazgos se atenúan o se invierten en el aula ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Preguntas para reflexionar

- Cuando una herramienta reduce la dificultad de una tarea, ¿qué parte de la dificultad eliminó: la que estorbaba o la que constituía el aprendizaje?
- Un ejemplo resuelto ayuda a quien es principiante y puede perjudicar a quien es experto. ¿Qué hay en su curso que le indica cuál de los dos es un estudiante concreto, en ese momento, para esa tarea?
- La retroalimentación de IA puede aumentar el esfuerzo sobre el material en lugar de reducirlo. ¿Su evaluación notaría la diferencia, o solo la valoración de satisfacción?
- Si la carga la sostienen conjuntamente una persona y una herramienta, ¿qué significa una puntuación individual de memoria de trabajo?
- ¿Cuáles de las valoraciones de carga de las encuestas de su institución sobrevivirían a la pregunta «carga de qué, para quién»?

## Introducción

El planteamiento de Sweller, desarrollado a partir de la década de 1980, entiende el aprendizaje como la construcción de esquemas en la [[cognitive-psychology|memoria de largo plazo]] bajo un cuello de botella estrecho. La memoria de trabajo puede procesar un puñado de elementos que interactúan entre sí, y no más, pero un esquema cuenta como un solo elemento una vez que existe. Todo lo que la teoría predice sobre la instrucción se deriva de esa asimetría: lo que abruma a quien es principiante es un solo paso para quien es experto, y un diseño que ignora la diferencia puede ser demasiado difícil y demasiado fácil en la misma aula.

En la educación con IA la teoría cumple dos funciones. Explica por qué la ayuda puede ser genuinamente útil: una herramienta puede sostener las partes de un problema que quien aprende todavía no puede sostener, y dejar la atención libre para la relación que se está enseñando. También explica por qué la ayuda puede resultar inerte o dañina: si la herramienta realiza el procesamiento que habría construido el esquema, quien aprende termina con un producto y sin estructura. La distinción no es retórica. Dos estudios recientes midieron ambas cargas por separado en el mismo diseño y encontraron que la herramienta aliviaba una mientras modificaba la otra en la dirección opuesta. Tampoco es la misma afirmación que la [[cognitive-offloading|descarga]], que describe lo que quien aprende entrega a una herramienta, ni que la [[cognitive-surrender|rendición]], que pregunta si quien aprende conserva el juicio.

## La arquitectura que supone la teoría

Tres compromisos hacen casi todo el trabajo. La memoria de trabajo está limitada en el número de elementos nuevos que interactúan y que puede sostener, no en el tiempo que dedica. La memoria de largo plazo es prácticamente ilimitada y almacena esquemas que agrupan esos elementos. La pericia es, por tanto, un cambio en lo que cuenta como elemento, lo que hace que las prescripciones instruccionales dependan del [[prior-knowledge|conocimiento previo]] en lugar de ser absolutas.

La magnitud central de la teoría es la *interactividad de elementos*: cuántas partes de una tarea deben sostenerse juntas para comprenderla. Una lista de vocabulario tiene baja interactividad porque sus ítems pueden aprenderse de uno en uno. Una ecuación tiene alta interactividad porque sus términos solo tienen sentido en conjunto. La dificultad que proviene de la interactividad no puede eliminarse sin eliminar el contenido, y por eso la teoría la distingue de la dificultad que proviene de la presentación.

Esa distinción es el punto donde se encuentran los [[worked-examples|ejemplos resueltos]], el [[scaffolding|andamiaje]], las [[desirable-difficulties|dificultades deseables]] y la [[retrieval-spacing-interleaving|práctica de recuperación]]. Cada uno es una respuesta distinta a la misma pregunta: qué procesamiento debe hacer el [[learning-design|diseño]] y cuál debe hacer quien aprende.

## Tres cargas y una revisión

La taxonomía conocida separa la carga intrínseca, fijada por la interactividad de elementos en relación con quien aprende; la carga extrínseca, impuesta por cómo se presenta y se maneja el material; y la carga pertinente, el esfuerzo de construir y automatizar esquemas. La regla de diseño se sigue de ahí: reducir la extrínseca, gestionar la intrínseca y proteger la pertinente.

Esa taxonomía ha sido revisada. Una reformulación de 2019 de Sweller y sus colegas eliminó la carga pertinente como fuente independiente y la trató como los recursos de memoria de trabajo que quien aprende asigna al procesamiento intrínseco. Muchos artículos empíricos, incluidos los dos que aparecen más abajo, siguen informando tres medidas separadas, y la diferencia importa al leerlos: un aumento de la «carga pertinente» puede significar que quien aprende está trabajando más sobre el material, no que haya aparecido un tercer tipo de carga.

La predicción más nítida de la teoría es el efecto de reversión por pericia: la orientación que ayuda a quien es principiante puede obstaculizar a quien ya tiene el esquema, porque esa orientación ahora es redundante y debe procesarse de todos modos. Es una predicción sobre la instrucción, no sobre [[learners|quien aprende]], y es comprobable con una herramienta en el circuito.

## Qué hace la IA generativa con cada carga

[[wu-genai-use-patterns-knowledge-organization-2026|Wu y sus colegas (2026)]] preguntaron a 1.157 [[higher-ed|estudiantes universitarios]] chinos por una tarea reciente de un curso y dividieron el reparto del trabajo de dos maneras. El uso sustitutivo entregaba al sistema el análisis central, el razonamiento o la generación de contenido; el uso aumentativo se apoyaba en explicaciones, pistas y retroalimentación mientras el estudiantado continuaba la tarea. Ambos redujeron la sobrecarga percibida (β = −0,159 y −0,252) y la carga extrínseca (β = −0,223 y −0,227). A partir de ahí, las dos formas se separaron con nitidez.

La sustitución predecía *menos* esfuerzo dedicado a comprender e integrar el material (β = −0,228); la aumentación predecía más (β = 0,303). Ese esfuerzo era el predictor más fuerte de cuán organizado le parecía al estudiantado su conocimiento después (β = 0,533, con un 38,9 % de la varianza explicada), y las rutas mediadas siguieron la misma división: −0,121 a través de la inversión en el caso de la sustitución, frente a 0,162 en el de la aumentación. Aliviar la carga y hacer el trabajo cognitivo son dos resultados distintos, y una herramienta puede producir el primero mientras elimina el segundo.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger y Liening (2026)]] separaron el acceso del uso en una simulación empresarial de cinco semanas con 234 estudiantes y 1.147 observaciones semanales. El simple hecho de ofrecer retroalimentación de [[conversational-ai|IA conversacional]] no movió ni la carga extrínseca (β = 0,071, p = 0,481) ni la carga pertinente (β = 0,019, p = 0,807). El estudiantado que la usaba con regularidad informó de una carga pertinente más alta que quien no la usaba (β = −0,468, p < 0,001) y que los controles (β = −0,253, p = 0,028), mientras que la carga extrínseca nunca se redujo por el acceso ni por el uso.

El patrón interno de ese estudio es el teóricamente interesante. La carga intrínseca impulsaba la carga extrínseca (β = 0,647), la [[metacognition|autorregulación metacognitiva]] impulsaba la carga pertinente (β = 0,363) y la carga extrínseca se asociaba negativamente con la carga pertinente (β = −0,178), que es lo que la teoría especifica. Ambas cargas también disminuyeron a lo largo de las cinco semanas (extrínseca β = −0,388), un efecto de novedad visible en una medida cognitiva y no en una de implicación.

Un humor alineado con el contenido puede bajar la carga intrínseca sin eliminar la tarea. [[xie-lightening-load-effects-agent-generated-2026|Xie, Liu y Hu (2026)]] realizaron un experimento 2 × 2 con 116 estudiantes universitarios chinos y un agente instructivo de IA generativa que ofrecía humor relacionado con el contenido o explicaciones neutras, y preguntas abiertas o cerradas. El humor redujo la carga cognitiva intrínseca sin elevar la extrínseca ni bajar la pertinente, y mejoró la retención de conocimiento y la motivación intrínseca; el formato de las preguntas no tuvo un efecto significativo.

## Cuando la ayuda se convierte en la carga

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf y sus colegas (2026)]] realizaron cuatro experimentos de ocho semanas con estudiantado de tercer año de [[cs-education|ciencias de la computación]] en Arabia Saudita (88, 158, 172 y 165 estudiantes), midiendo la carga cada semana y evaluando el desempeño después de retirar el apoyo. El segundo experimento produjo el cruce que la teoría predice: la orientación detallada redujo la carga extrínseca y elevó las puntuaciones sin apoyo en el estudiantado con menor pericia, pero aumentó la carga extrínseca y bajó las puntuaciones en el estudiantado con mayor pericia.

Los otros experimentos acotan el efecto. Las tareas más difíciles elevaron la carga intrínseca y perjudicaron a quien era principiante aproximadamente el doble, sin invertir por sí solas el valor del apoyo. El acceso personalizado a la cuenta ayudó a quien tenía más dificultades y no dañó a quien tenía más dominio. Un beneficio decreciente a medida que crece la pericia no es lo mismo que una reversión, y solo la condición de orientación llegó al segundo caso.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn y sus colegas (2026)]] probaron directamente la cuestión del formato de entrega. Ochenta y seis [[undergraduate-education|estudiantes universitarios]] en nueve grupos de recitación resolvieron un problema de la ley de Gauss con un ejemplo resuelto inteligente entregado por chatbot, un ejemplo resuelto estático equivalente o un guion de clase. Las tres condiciones mejoraron y no se separaron entre sí. Cuatro semanas después, en una muestra reducida y autoseleccionada, el ejemplo estático superó al guion y las dos condiciones de ejemplo resuelto seguían sin diferir. En la tarea para casa de elección libre, entre el 62 y el 71 % del estudiantado usó solo el ejemplo estático y como máximo un 8 % usó solo el chatbot.

Un cuasi-experimento con 86 estudiantes de último año de [[secondary-education|secundaria]] en Ghana encaja en el mismo patrón: un andamiaje generativo diseñado para formular preguntas en lugar de resolver elevó las puntuaciones de demostración geométrica frente a un control, y la ganancia se mantuvo tras ajustar por la línea base ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). La [[visualization|visualización]] por sí sola no construyó la habilidad de demostración, de modo que el andamiaje aportó orientación y no solo presentación.

Diseñar para la carga, en otras palabras, no exige el mecanismo de entrega más reciente. El ejemplo resuelto estático ya implementa la prescripción de la teoría, y la versión conversacional no añadió aprendizaje medible.

Ayudar también se convierte en carga cuando verificarlo cuesta más que la tarea misma. En una encuesta de tres oleadas a 538 estudiantes universitarios chinos, [[ye-ai-verification-burden-academic-exhaustion-2026|Ye y Zhao (2026)]] separan dos costes del estudio asistido por IA: la carga de verificación, el esfuerzo de establecer si una afirmación es creíble, y la fragmentación de la interacción, la interrupción de la continuidad de la tarea. Las tres características de la salida elevaron ambas, la contradicción con más fuerza (0,300 y 0,273); la carga de verificación mostró la asociación más fuerte con la sobrecarga (0,329 frente a 0,226), y el agotamiento emocional la vía directa más fuerte hacia la desconexión (0,286). El conocimiento del dominio percibido amortiguó solo ligeramente las vías de la carga a la sobrecarga (−0,093 y −0,071).

Un experimento con 70 personas principiantes en programación halló que un agente LLM dinámico bajó la carga extrínseca y elevó la carga pertinente mientras conservaba la intrínseca; las condiciones del estudio se agruparon, de modo que las cargas se vinculan al diseño adaptativo y no solo al modelo ([[pan-flow-experience-programming-llm-agent-2027|Pan et al., 2027]]).

## Diseñar para la carga con IA

El caso positivo más claro es una herramienta construida para preguntar en lugar de resolver. En un estudio cuasi-experimental con 86 estudiantes ghaneses de secundaria superior, un andamiaje de [[generative-ai|IA generativa]] que producía representaciones y planteaba preguntas de justificación elevó las puntuaciones de razonamiento y demostración geométrica de 12,37 a 21,74, frente a una ganancia mucho menor del grupo control, y la ventaja se mantuvo con un ANCOVA. La herramienta sostenía la carga representacional y dejaba el argumento al estudiantado.

La regla de diseño que se sigue es estrecha y comprobable. Eliminar la carga extrínseca: instrucciones poco claras, atención dividida, explicación redundante, la búsqueda de un archivo perdido. Proteger el procesamiento que construye el esquema, incluso cuando una herramienta podría hacerlo más rápido. Calibrar según la pericia, porque la misma orientación es un andamiaje para un estudiante y un impuesto para otro.

La explicación de [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] sobre los entornos de IA a ritmo propio añade la versión regulatoria del mismo punto: quienes tienen dificultades en los formatos a ritmo propio difieren en la [[self-regulated-learning|planificación y el monitoreo]], no solo en la [[motivation|motivación]], así que el andamiaje debe apuntar a la regulación y no a la entrega de contenido.

## Dónde la teoría está en disputa

**Medición.** La carga suele [[self-report-measures|autodeclararse]], y las tres categorías son difíciles de separar en la práctica. Quienes firman el trabajo de Yusuf defienden medirlas por separado precisamente porque se comportaron de forma distinta: la carga extrínseca reflejaba si el apoyo se había vuelto redundante, mientras que la carga intrínseca reflejaba las exigencias de la tarea. Una única valoración de «dificultad» habría confundido ambas.

**Estatus del constructo.** La degradación de la carga pertinente en 2019 retiró de la arquitectura una de las tres categorías principales de la teoría. Los estudios que aún la informan no son necesariamente erróneos, pero quien lee conviene que compruebe qué versión de la teoría usa un artículo antes de comparar coeficientes.

**Falsabilidad.** Las explicaciones de carga suelen ofrecerse después del resultado: se dice que una tarea que funcionó gestionó la carga y que una que fracasó la sobrecargó. La teoría es comprobable cuando formula una predicción direccional de antemano, como hace la reversión por pericia, y es más débil cuando se usa para redescribir un resultado.

**Unidad de análisis.** La [[distributed-cognition|cognición distribuida]] y la [[sidorkin-extended-executive-cognition-2025|cognición ejecutiva extendida de Sidorkin (2025)]] sostienen que, en el trabajo rico en herramientas, la carga la sostienen conjuntamente la persona y el sistema. La teoría de la carga cognitiva modela una memoria de trabajo; quien aprende más un agente no es una memoria de trabajo, y la teoría no tiene una explicación asentada de la pareja.

**Tiempo.** [[critical-thinking-paradox-genai-learning-2026|Lin y Al-Hada (2026)]] nombran la *deuda cognitiva*: una posible reducción acumulativa del desempeño sin ayuda que sobrevive al episodio asistido. Las medidas de carga de una sola sesión no pueden verla, y ese constructo es la razón principal para tratar una sesión cómoda como evidencia débil de aprendizaje.

**Un ensayo aleatorizado encuentra la reducción de carga cuando la ayuda es opcional y está anclada al texto asignado.** [[cognitive-load-genai-reading-rct-2027|Veng y Rutherford (2026)]] dieron a 92 [[language-learning|estudiantes de inglés]] acceso opcional a un chatbot mientras leían textos de estadística, frente a un control activo que respondía a las mismas encuestas emergentes de carga y a un grupo de práctica habitual. La comprensión subió por encima de ambos, y solo la vía de la carga extrínseca mostró un efecto indirecto significativo: la carga extrínseca bajó, la pertinente subió y la intrínseca no se movió. La diferencia está en el diseño: el acceso era opcional y estaba anclado al texto asignado, de modo que la ayuda llegaba donde la lectura se atascaba en lugar de sustituir la lectura misma.

## Implicaciones para la práctica

- **Escriba el presupuesto de carga antes de elegir la herramienta.** Nombre qué procesamiento debe construir la tarea y después decida qué puede hacer la herramienta. Si la tarea consiste en construir un argumento, una herramienta que lo produce ha eliminado la tarea.
- **Reduzca primero la carga extrínseca y compruebe que bajó.** Los dos estudios que la midieron encontraron que la herramienta no reducía la carga extrínseca por sí sola. El acceso no es tratamiento: el efecto apareció solo en el estudiantado que usaba la retroalimentación con regularidad.
- **Calibre la orientación según la pericia y espere un cruce.** La orientación intensa ayudó a quien era principiante y elevó la carga extrínseca de quienes sabían más en el mismo experimento. Un único ajuste por defecto será erróneo para uno de esos grupos.
- **Prefiera la entrega más simple que implementa el diseño.** Un ejemplo resuelto estático igualó a uno entregado por chatbot, y el estudiantado lo eligió cuando se le dio la opción.
- **Mida el desempeño sin ayuda, no la comodidad de la sesión.** La carga que importa es la que persiste cuando se retira el apoyo.
- **No trate una dificultad menor como éxito.** El uso sustitutivo redujo ambas medidas de carga y predecía menos inversión; el uso aumentativo las redujo y predecía más.

## Concepciones erróneas comunes

- **«La teoría de la carga cognitiva dice que hay que facilitar el aprendizaje».** Dice que hay que eliminar la carga que no cumple ninguna función de aprendizaje y proteger la que sí la cumple. Las [[desirable-difficulties|dificultades deseables]] son la violación deliberada de la versión fácil, y la teoría las respalda.
- **«Si la IA reduce la carga, mejora el aprendizaje».** El uso sustitutivo redujo la sobrecarga y la carga extrínseca y predecía menos esfuerzo sobre el material, lo que a su vez predecía un conocimiento menos organizado.
- **«Más orientación siempre es más seguro».** La orientación redundante para una persona experta se convierte en carga nueva, que es el cruce que Yusuf y sus colegas observaron con un tutor de IA generativa.
- **«La carga puede leerse en una encuesta de satisfacción».** Ambas cosas son separables: en el estudio de simulación, las cargas bajaron a lo largo de cinco semanas mientras el relato de implicación de la intervención no cambió, y el acceso por sí solo no movió ninguna medida de carga.
- **«La teoría de la carga cognitiva trata de la memoria de trabajo individual, así que no puede describir el uso de IA».** Describe bien la mitad individual; la pareja es un problema teórico abierto, que es de lo que discuten los planteamientos de la cognición distribuida y extendida.
