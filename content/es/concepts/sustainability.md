---
title: Sostenibilidad
created: "2026-09-28T19:11:56-04:00"
updated: "2026-12-25T18:20:39-05:00"
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
translation_of: concepts/sustainability
source_updated: "2026-12-21T18:30:43-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> **Sostenibilidad** — la intersección de dos preocupaciones: cómo puede usarse la IA *para* resultados de sostenibilidad en la educación (IA para la sostenibilidad, incluida la educación para el desarrollo sostenible y la educación verde), y cómo hacer que la IA misma sea *sostenible* (IA sostenible, reduciendo la huella ambiental, ética y social de los sistemas de IA en la educación). Como usuarios y desarrolladores de IA a la vez, las instituciones educativas deben impulsar objetivos ambientales y sociales al tiempo que garantizan un uso responsable y ético de la IA.

## Preguntas para reflexionar

- El campo separa dos vías: «IA para la sostenibilidad» e «IA sostenible». ¿Se le ocurre una forma en que una herramienta de IA podría impulsar un objetivo y a la vez socavar el otro?
- Entrenar y ejecutar [[llm|modelos de lenguaje grandes]] conlleva una huella real de carbono y agua. Cuando una institución promueve la sostenibilidad como valor mientras despliega IA intensiva en energía, ¿qué tensiones surgen y quién debería ponderarlas?
- Antes de seguir leyendo, ¿cómo definiría la «educación sostenible»? Se la trata como un proyecto basado en valores y centrado en las personas, distinto de usar la educación como instrumento para la sostenibilidad; ¿en qué se diferencian?
- Si se espera que la educación construya la «conciencia de sostenibilidad» de [[learners|quienes aprenden]], ¿qué papel podría desempeñar la IA en ello, y podría la integración de la IA en el currículo enseñar sostenibilidad mientras su propia huella contradice silenciosamente la lección?
- ¿Qué significaría que una institución educativa fuera genuinamente sostenible en su uso de la IA, y cuáles de sus decisiones (compra, despliegue, docencia) cree que importan más?

## Introducción

La sostenibilidad en el AIED abarca tres encuadres que se solapan: la **educación sostenible** (un proyecto educativo basado en valores y centrado en las personas), la **sostenibilidad en la educación** (usar la educación como instrumento para la sostenibilidad) y la **educación para el desarrollo sostenible** (EDS, la agenda política global, en especial el [[k-12|Objetivo de Desarrollo Sostenible 4]]). La IA se cruza con cada uno de ellos de forma distinta, y el campo distingue dos vías centrales: la **IA para la sostenibilidad** (la IA como herramienta para lograr resultados de sostenibilidad) y la **IA sostenible** (reducir la propia huella ambiental y ética de la IA).

La vía ambiental tiene una laguna documentada: [[gillette-partnership-ethics-genai-higher-education-2026|Gillette et al. (2026)]] informan de que las consecuencias ambientales de la [[generative-ai|IA generativa]] no se discutían en los [[educational-policy-ai|documentos de política]] de la universidad del sitio del estudio, y sostienen que una orientación institucional que las omite no aborda las preocupaciones que mantienen el profesorado y el estudiantado.

De Koning y Nederhand (2026) sostienen que el impacto ambiental de la IA generativa está en gran medida ausente de la política de educación superior, y que el comportamiento de las personas usuarias —elegir si se escribe un prompt y con qué frecuencia— es una palanca subutilizada junto a las mejoras de eficiencia en hardware y software ([[de-koning-greening-genai-higher-education-2026|De Koning y Nederhand, 2026]]).

## La taxonomía en dos partes

La revisión de alcance de [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]] organiza el campo en dos vías interconectadas pero distintas:

- **IA para la sostenibilidad** — usar la IA para impulsar resultados de sostenibilidad. En educación esto incluye la IA para la gestión energética, la vigilancia climática, los programas de campus verdes y los currículos integrados con IA que construyen la conciencia de sostenibilidad de quienes aprenden (por ejemplo, el marco AI-SEE para la [[engineering-education|educación en ingeniería]] sostenible). Se fundamenta en la agenda global de la educación para el desarrollo sostenible.
- **IA sostenible** — reducir los impactos ambientales y éticos directos de la propia IA. Esto abarca la huella de carbono y de agua de los modelos de lenguaje grandes, el despliegue energéticamente eficiente y en servidores propios, y los marcos éticos y de gobernanza necesarios para garantizar que el uso de la IA en la educación sea en sí mismo responsable y sostenible.

## Usar la IA para la sostenibilidad en la educación

Un corpus creciente de trabajo trata la IA como herramienta *para* la [[environmental-education|educación]] y los resultados de sostenibilidad:

- **Currículos integrados con IA que construyen conciencia de sostenibilidad.** [[liu-ai-sustainable-engineering-education-2026|Liu et al. (2026)]] proponen el marco AI-SEE (impulsado por la inteligencia, capacitado para lo verde, liderado por la responsabilidad, integrado con la práctica), que integra la IA en todo el [[curriculum-design|currículo]] como [[scaffolding|andamiaje]] cognitivo y recurso para el análisis de sostenibilidad a nivel de sistema. En un caso de ingeniería con 144 estudiantes, mejoró la conciencia de sostenibilidad y produjo [[student-engagement|implicación]] conductual en los niveles personal, académico, profesional y social, con difusión social más allá del aula.
- **La IA en la educación verde y sostenible.** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] encontró que el [[learning-design|diseño didáctico]] asistido por IA bajo restricciones de pedagogía del desarrollo sostenible mejoró los flujos de trabajo docentes y el diseño [[pedagogy|pedagógico]]. [[riandi-teacher-ai-green-energy-education-2026|Riandi et al. (2026)]] encontraron que el uso práctico de la IA por parte del profesorado en ciencias y energía verde, y su implicación en el desarrollo de materiales alineados con la EDS —más que el conocimiento o las actitudes abstractas sobre la IA—, predecía su capacidad para integrar la IA en la [[k-12|educación en energía verde]].
- **La sostenibilidad como proyecto basado en valores.** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami y Atallah (2026)]] sostienen que la contribución de la IA a la educación sostenible es condicional y está mediada por la gobernanza: solo apoya la sostenibilidad cuando la adopción se subordina a valores educativos explícitos y a propósitos centrados en las personas, y no a la tecnologización y la mercantilización. Esto vincula la sostenibilidad con la [[ethics|ética]] y la [[critical-pedagogy|pedagogía crítica]].

La evidencia de la vía afectiva es más débil que el encuadre. En una demostración pequeña, unas imágenes generadas de un paisaje contaminado produjeron aproximadamente el doble de activación electrodérmica que una fotografía real, mientras que la [[empathy|empatía]] y la responsabilidad hacia el entorno no se midieron ([[lim-ai-wearables-environmental-empathy-2024|Lim et al., 2024]]).

## Hacer que la IA misma sea sostenible

La adopción duradera de la IA puede depender más de las condiciones sociales que de la eficiencia ambiental. [[alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026|Alqurni (2026)]] modeló diez constructos que combinan el uso de IA y metaverso en la educación superior con preocupaciones ambientales, sociales y de gobernanza, encuestando a estudiantes universitarios de Arabia Saudí y estimando mínimos cuadrados parciales. El acceso inclusivo y la preparación del profesorado elevaron la aceptación del estudiantado, que medió los vínculos con la adopción sostenible; la eficiencia ambiental tuvo una asociación directa modesta, mientras que el uso ético no mostró ninguna. El modelo es transversal y autoinformado, así que la durabilidad se infiere y no se observa.

La segunda vía se ocupa de la propia huella de la IA en entornos educativos:

- **Impacto ambiental de los modelos grandes.** [[llm-environmental-impact-student-usage-2026|los estudios sobre el uso de LLM]] documentan la huella de carbono y de agua de los modelos de lenguaje grandes, que es significativa dada la alta adopción entre el estudiantado universitario. Esta es la dimensión ambiental directa de la IA sostenible.
- **Despliegue energéticamente eficiente y en servidores propios.** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] demuestran que los asistentes de base de conocimiento con IA pueden ejecutarse en hardware de consumo con [[open-education|recursos educativos abiertos]], lo que reduce la huella ambiental y de coste de la IA en la educación: un patrón de diseño concreto de IA sostenible.
- **Marcos éticos y de gobernanza.** La IA sostenible no es solo ambiental: requiere marcos de [[governance|gobernanza]] y [[ethics|ética]] que garanticen la transparencia, la rendición de cuentas, la [[human-in-the-loop-ai|supervisión humana]] y un acceso [[equity-in-ai-education|equitativo]], algo que, como señalan [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]], suele faltar en las aplicaciones universitarias actuales.

## El aprendizaje sostenible como objetivo pedagógico

La gamificación y la IA en la educación para la sostenibilidad necesitan una teoría del propósito y no solo puntos. [[pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026|Pinzón-Salazar et al. (2026)]] presentan un análisis conceptual que sintetiza aplicaciones de energía doméstica hasta simulaciones corporativas y proponen un marco con la educación como núcleo transformador donde se encuentran gamificación, IA y sostenibilidad. Distinguen la gamificación instrumental, orientada al cumplimiento mediante recompensas, de la gamificación transformadora, orientada a la conciencia crítica y al compromiso intrínseco. La evidencia se apoya en diseños cortos, autoinformados y de pre-post, y el caso de curso ilustrativo es descriptivo. El marco no se ha puesto a prueba frente a datos de resultados.

Una línea relacionada enmarca la sostenibilidad no solo como una preocupación ambiental o institucional, sino como una propiedad del propio aprendizaje. El argumento más amplio de que este reencuadre sirve a intereses particulares se recoge bajo las [[critiques-of-ai-in-education|críticas a la IA en la educación]]. [[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu et al. (2026)]] sostienen que el aprendizaje asistido por IA corre el riesgo de descarga cognitiva y de desvinculación de contextos auténticos, y proponen marcos (E3-HOT) para el **aprendizaje sostenible**: un aprendizaje que persiste, se transfiere y sigue conectado a problemas reales en lugar de quedar cortocircuitado por la [[cognitive-offloading|descarga cognitiva]]. Esto conecta la sostenibilidad con la [[agency|agencia]] y el [[critical-thinking|pensamiento crítico]].

- **Una explicación de puerta de control.** [[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos (2026)]] define la sostenibilidad pedagógica como el valor duradero de aprendizaje producido bajo condiciones económicas, sociales, ambientales e institucionales que pueden mantenerse, y convierte ese valor en una puerta no compensable y no en un pilar entre cinco.

## Conexiones con otros conceptos

La sostenibilidad y la IA en la educación se sitúan en la intersección de la [[ethics|ética]], la [[governance|gobernanza]], la [[ai-education|IA en la educación]] y las ciencias ambientales y energéticas. Se apoya en la [[teacher-education|formación del profesorado]] y el [[teacher-role|rol docente]] para el desarrollo de capacidades, en el [[learning-design|diseño del aprendizaje]] para la pedagogía, y conecta la [[cognitive-offloading|descarga cognitiva]] y el [[critical-thinking|pensamiento crítico]] a través de la lente del «aprendizaje sostenible». Como ambas vías son transversales, la sostenibilidad es un tema fundacional que aparece en la [[higher-ed|educación superior]], en K-12 y en contextos profesionales.

## Implicaciones para la práctica

La administración puede exigir cifras de carbono y agua en la política de IA y en cada solicitud de compra, ya que una orientación que las omite deja sin abordar una tensión que el estudiantado y el personal ya perciben.

Quienes forman al profesorado pueden construir un taller en torno a la creación de un recurso didáctico de sostenibilidad con IA y no en torno a conceptos de IA. El dominio de la tecnología por parte del profesorado importó menos para la enseñanza de la energía verde que su implicación práctica en producir materiales alineados.

Quienes ofrecen desarrollo profesional al profesorado pueden añadir un paso de cribado a cualquier diseño curricular asistido por IA, comprobando si las tareas generadas amplían el pensamiento sobre sostenibilidad o reciclan los ejemplos habituales del libro de texto. Un modelo hereda las prioridades de su material de origen a menos que intervenga quien revisa.

El profesorado puede proponer a las clases una tarea que use la IA con un problema del campus o de un sistema y exija al estudiantado comprobar su salida frente a restricciones reales, de modo que la herramienta sirva al contenido de sostenibilidad en lugar de convertirse en la lección.

La administración puede elegir un despliegue local en máquinas corrientes con material de licencia abierta para los asistentes de rutina. La misma disposición reduce a la vez el consumo energético y el gasto, y mantiene los datos del estudiantado en el centro.

## Concepciones erróneas

- **«El conocimiento abstracto sobre IA predice la capacidad del profesorado para enseñar sostenibilidad.»** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] encontró que el **uso práctico de la IA** por parte del profesorado en contextos de ciencias y energía verde, y su **implicación en el desarrollo de materiales alineados con la EDS** —**más que el conocimiento o las actitudes abstractas sobre la IA**—, predecían su capacidad. Saber sobre IA y saber construir con ella divergían, y la vía práctica predecía más.
- **«El diseño didáctico asistido por IA bajo una pedagogía de la sostenibilidad produce pedagogía de la sostenibilidad.»** El mismo trabajo encontró que el [[learning-design|diseño didáctico]] asistido por IA bajo la pedagogía del desarrollo sostenible **restringía** el diseño de formas concretas en lugar de ampliarlo. Un modelo entrenado con materiales convencionales reproduce encuadres convencionales a menos que el trabajo de diseño lo corrija.
- **«La sostenibilidad es un tema, no un eje transversal.»** Como ambas vías recorren todos los niveles, la sostenibilidad aparece en la [[higher-ed|educación superior]], en K-12 y en contextos profesionales, lo que significa que es un tema fundacional que debe abordarse dentro de cada disciplina en lugar de enseñarse como una asignatura aparte.
