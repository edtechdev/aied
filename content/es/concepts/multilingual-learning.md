---
connected_resources: [mglearn]
title: Aprendizaje multilingüe
created: "2026-09-28T19:10:33-04:00"
updated: "2026-12-28T08:02:50-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
source_updated: "2026-12-27T09:12:13-05:00"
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
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-28"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

> El aprendizaje multilingüe en la educación con IA se ocupa de cómo las [[ai-technologies|tecnologías]] educativas y los sistemas basados en LLM apoyan a quienes aprenden en distintas lenguas, dialectos y contextos lingüísticos de bajos recursos, y de los riesgos de exclusión lingüística cuando los sistemas de IA se construyen principalmente para lenguas dominantes.

## Preguntas para reflexionar

- La mayoría de los modelos de IA se entrenan sobre todo con lenguas de altos recursos como el inglés. Si usted piensa, estudia o es evaluado en otra lengua, ¿cómo podría eso desfavorecerle de forma sistemática, incluso si la herramienta parece «funcionar» en inglés?
- ¿Qué exige una equidad genuina más allá de simplemente traducir el contenido de IA a otra lengua?
- La evaluación automatizada puede mostrar sesgo lingüístico y penalizar a quienes no son hablantes nativos incluso por el mismo razonamiento. Si usted implementara una calificación con IA, ¿qué comprobaría para asegurarse de que es justa entre lenguas y no solo precisa en una?
- Las lenguas de bajos recursos pueden atenderse [[llm-training-and-fine-tuning|ajustando modelos finamente]] con corpus curados, incluso con limitaciones prácticas de hardware. ¿Qué compensaciones esperaría entre la eficiencia y la fidelidad con que el modelo maneja una lengua de bajos recursos?
- La IA multilingüe debe ir más allá de la traducción para reflejar una pedagogía culturalmente relevante: contenido que sea apropiado lingüística *y* contextualmente. ¿Cómo podría un contenido perfectamente traducido seguir fallando a un estudiante si ignora el contexto y la cultura locales?

## Introducción

El aprendizaje multilingüe se ocupa de la educación de quienes estudian o piensan en lenguas distintas de las dominantes, y es una dimensión de equidad central de la IA en la educación: la [[generative-ai|IA generativa]] se entrena y se ajusta de forma abrumadora con lenguas de altos recursos, lo que puede desfavorecer sistemáticamente a todos los demás. El tema abarca el trabajo técnico (adaptar modelos a lenguas de bajos recursos y corpus dialectales, la [[rag|recuperación]] en lenguas no dominantes), las preocupaciones pedagógicas ([[culturally-relevant-pedagogy|instrucción anclada localmente]]) y la equidad estructural (quién puede acceder siquiera a una IA educativa útil), lo que lo hace inseparable de la [[digital-divide|brecha digital]] y de la [[equity-in-ai-education|equidad en la educación con IA]].

## Panorama general

El aprendizaje multilingüe es una dimensión de equidad central de la [[ai-education|IA en la educación]]. La IA generativa y los [[llm|LLM]] se entrenan y se ajustan de forma abrumadora con lenguas de altos recursos, lo que puede desfavorecer sistemáticamente a quienes estudian o piensan en otras lenguas. El tema abarca retos técnicos (adaptar modelos a lenguas de bajos recursos, corpus dialectales, [[rag|RAG]] en lenguas no dominantes), preocupaciones [[pedagogy|pedagógicas]] (instrucción culturalmente relevante y anclada localmente) y equidad estructural (quién accede siquiera a una IA educativa útil).

## Enfoques técnicos

- **Ajuste fino para lenguas de bajos recursos:** Nwogo et al. (2026) [[multilingual-adaptive-learning-nigeria-2026|ajustaron finamente un LLM ajustado por instrucciones con un corpus curado de pidgin nigeriano]] dentro de una plataforma de [[adaptive-learning|aprendizaje adaptativo]], y analizaron sistemáticamente las compensaciones de la cuantización (4/5/8 bits) entre fidelidad semántica y eficiencia computacional, mostrando que las lenguas de bajos recursos pueden atenderse con limitaciones prácticas de hardware. Véase también el [[bilingual-llm-lecture-companion-srl-2026|compañero de clase bilingüe con LLM]] para el [[self-regulated-learning|aprendizaje autorregulado]].
- **Equidad de corpus y de datos:** construir corpus curados (por ejemplo, pidgin nigeriano, sistemas de conocimiento indios mediante [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) es una estrategia recurrente para permitir la salida del modelo en las propias lenguas de quienes aprenden.
- **[[speech-and-voice-technologies|Contextos orales y con la voz como primer medio]]:** los [[kutti-ai-voice-first-learning-companion|compañeros con la voz como primer medio]] y los [[structural-silence-underrepresented-language-ai-2026|análisis del silencio estructural]] abordan contextos en los que la IA basada en texto falla con hablantes de lenguas subrepresentadas.

## Equidad y pedagogía

La IA multilingüe debe ir más allá de la traducción para reflejar una [[culturally-relevant-pedagogy|pedagogía culturalmente relevante]]: generar contenido que sea lingüística y contextualmente apropiado. Los estudios sobre la [[llm-cultural-relevance-k12|relevancia cultural de los LLM en K-12]] y sobre el [[scaffolding-critical-engagement-genai-minority-students|compromiso crítico con la IA generativa entre estudiantes de minorías]] muestran que la alineación lingüística y cultural determina si el estudiantado se beneficia de verdad. Si no se atiende, el sesgo monolingüe de la IA profundiza la [[digital-divide|brecha digital]] y socava la [[equity-in-ai-education|equidad]] en todo el [[global-south|Sur global]].

El andamiaje digital es a menudo general y no lingüístico. [[wan-digital-scaffolding-minority-language-learners-2026|Wan et al. (2026)]] entrevistaron a directores, docentes, familias y estudiantes de cuarto grado en dos escuelas primarias de Guangxi que atendían a estudiantes de minorías lingüísticas. La infraestructura era sólida y las plataformas multimedia, habituales, pero la tecnología funcionaba como ayuda instructiva general y no como andamiaje lingüístico específico; el estudiantado quería subtítulos, dictado, reconocimiento de voz y funciones conscientes del dialecto, mientras que las personas adultas insistían en la regulación y la eficiencia.

[[bakken-writing-communities-driven-cross-linguistic-2026|Bakken et al. (2026)]] muestran cómo puede verse la traducción cuando permanece visible y revisable en lugar de convertirse en un sustituto de la producción. En una plataforma transnacional de escritura que conecta a estudiantes de primaria superior de Noruega, España, Portugal e Irlanda, el estudiantado escribía textos, recibía traducciones de LLM y editaba las traducciones de sus pares. En 151 encuestados, la implicación fue alta en los tres roles, mientras que las entrevistas mostraron una conciencia emergente del público junto a una edición que se quedaba en gran medida en la ortografía y la puntuación. Los autores leen el caso como una comunidad de escritura en la que el modelo es un miembro extra, no un reemplazo del juicio humano.

Una auditoría de los principios sobre IA relacionados con la educación de 28 [[higher-ed|universidades]] australianas encontró que ninguno de los 28 aborda al estudiantado de origen no anglófono. Las únicas menciones a la lengua fueron un uso permitido en Edith Cowan y una prohibición de la traducción con IA en Bond, lo que deja la cuestión en manos de cada asignatura y no de un principio institucional ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

[[paul-theory-practice-human-synergy-ethical-2026|Paul et al. (2026)]] convierten esa brecha en un marco de diseño. FABLE nombra cinco dimensiones para el uso multilingüe de la IA: Equidad, Autonomía, Beneficencia, Integridad del aprendizaje y Explicabilidad. El marco procede de una síntesis narrativa crítica y de una encuesta exploratoria a 48 docentes y profesionales de lenguas, que estuvieron moderada a fuertemente de acuerdo en que las cinco dimensiones eran relevantes y aplicables; los autores lo presentan como evidencia inicial de relevancia, no de eficacia probada.

El translenguaje es una posibilidad que los [[conversational-ai|chatbots]] generativos añaden y que las herramientas lingüísticas anteriores no ofrecían. En una [[meta-analysis-systematic-review|revisión sistemática]] de 24 estudios, quienes aprendían pedían frases y explicaciones contextualizadas en su propia lengua como puente hacia la [[language-learning|lengua meta]], un uso que los revisores clasifican como una subcapacidad nueva y no como otra reempaquetada ([[genai-chatbots-language-learning-affordances-review-2026|Lopez y Arabadzhy (2026)]]).

El coste lingüístico de incorporarse a una herramienta es medible: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] encontraron que quienes aprendían inglés tardaban significativamente más que los hablantes nativos en un tutorial andamiado de creación de [[agentic-ai|agentes]], mientras que la tarea de diseño abierta no mostró diferencias.

El inglés domina incluso allí donde se usan a diario cuatro lenguas. Entre 42 estudiantes de Curazao y Aruba, dos tercios nombraron el inglés como su lengua preferida para la IA, y solo las sesiones con GPT se desplazaron hacia el papiamento a medida que la conversación se volvía local ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Las lenguas sin apoyo son un muro estructural, no un problema de prompts.** En entrevistas con 30 [[teacher-role|docentes]] de [[k-12|K-12]] de Sudáfrica, Taiwán y Estados Unidos, ocho no consiguieron una salida utilizable en sepedi, sesoto o afrikáans, y una docente taiwanesa no pudo obtener ninguna de dos lenguas locales ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Los autores llaman **distancia cultural** a la brecha entre el repertorio cultural por defecto de un modelo y las exigencias de un aula, y la gradúan por el esfuerzo que invierte el profesorado y por si ese esfuerzo produce una salida utilizable. Las ediciones menores marcan distancia baja, la reformulación sostenida marca distancia media, y las lenguas ausentes, el conocimiento no digitalizado y los filtros de contenido marcan distancia alta, que ningún esfuerzo docente cierra. La distancia se adhiere a una tarea y no a una herramienta o a una cultura, así que el mismo docente se situaba en varios niveles.

[[broughton-ai-coaching-teacher-efficacy-multilingual-2026|Broughton et al. (2026)]] muestran otra forma de reducir esa carga: en un estudio de coaching de un año en primaria, un agente de IA tradujo los estándares lingüísticos WIDA a rúbricas curriculares mientras las personas coach conducían diálogos sobre datos. El profesorado valoró las rúbricas generadas por el agente como más utilizables que los cuadros originales, pero la herramienta no podía hacer el juicio sobre lengua frente a discapacidad que seguía en manos de los educadores. El caso añade un modelo K-12 de la IA como andamiaje interpretativo para estudiantes multilingües en lugar de un traductor o una herramienta de ubicación.

## Sesgo en la evaluación

Las preocupaciones multilingües también afectan a la [[automated-assessment|evaluación automatizada]]: [[ai-scoring-language-bias-physics|la calificación con IA puede mostrar sesgo lingüístico]] (por ejemplo, en [[physics-education|física]]), penalizando a quienes no son hablantes nativos. Garantizar que las herramientas de evaluación sean justas entre lenguas forma parte de la [[assessment-validity|validez de la evaluación]].

El juicio comparativo basado en LLM es un caso en el que el sesgo siguió la línea base humana y no al modelo: las puntuaciones de [[writing-education|escritura]] informativa de los cursos 3.º a 6.º convergieron con las [[rubrics|rúbricas]] de los investigadores (r = .59–.73) y mostraron patrones de sesgo predictivo para quienes aprenden en varias lenguas similares a los de la calificación humana, sin evidencia de que una mayor capacidad o coste del modelo mejorara la validez ([[llm-comparative-judgment-writing-screening-2026|Mercer y Reed (2026)]]).

La evaluación de la escritura plantea el mismo problema a quienes aprenden en varias lenguas, pero de otra forma. Cantero Sandoval (2026) propone un marco bajtiniano en el que los sistemas generativos empujan la evaluación hacia formas estandarizadas, mientras que el juicio responsable del profesorado preserva el significado pragmático, la voz autoral y los repertorios multilingües; un piloto exploratorio con 62 maestros en formación de primaria en España sirvió de base para el marco. El marco trata esas tres dimensiones como aquello que la evaluación generativa puede aplanar, y sitúa el juicio interpretativo del docente, y no la puntuación del modelo, como contrapeso ([[cantero-sandoval-bakhtinian-framework-multilingual-writing-2026|Cantero Sandoval (2026)]]).

## Implicaciones para la práctica

- **Extienda la IA a las propias lenguas de quienes aprenden, no solo al inglés.** Ajuste finamente o configure modelos para lenguas de bajos recursos y no dominantes ([[multilingual-adaptive-learning-nigeria-2026|plataforma de pidgin nigeriano]]) en lugar de imponer herramientas solo en inglés; combine la IA con [[rag|RAG]] y corpus locales cuando sea posible.
- **Proteja la evaluación frente al sesgo lingüístico.** [[ai-scoring-language-bias-physics|La calificación con IA]] puede penalizar a quienes no son hablantes nativos: use una evaluación sensible a la lengua o moderada por personas para proteger la [[assessment-validity|validez de la evaluación]] y la [[equity-in-ai-education|equidad]].
- **Refleje la cultura y el contexto, no solo la traducción.** La IA multilingüe debe ir más allá de la traducción hacia una [[culturally-relevant-pedagogy|pedagogía culturalmente relevante]]: genere contenido lingüística y contextualmente apropiado ([[llm-cultural-relevance-k12|relevancia cultural en K-12]]).
- **Combine la IA con estructuras de apoyo multilingües.** Use modos orales y con la voz como primer medio ([[kutti-ai-voice-first-learning-companion|compañeros con la voz como primer medio]]) allí donde la IA basada en texto falla, y apoye la [[self-regulated-learning|autorregulación]] en contextos bilingües ([[bilingual-llm-lecture-companion-srl-2026|compañero de clase bilingüe]]).
- **Vigile la brecha digital.** El sesgo monolingüe de la IA profundiza la [[digital-divide|brecha digital]] y socava el acceso en todo el [[global-south|Sur global]]: planifique una infraestructura y un acceso equitativos junto con la elección de herramientas.
- **El trabajo adaptativo recae sobre el docente.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding y Liu (2026)]] encontraron que el profesorado universitario de lenguas distintas del inglés adapta las consignas, corrige la lengua del modelo, recontextualiza el contenido culturalmente y cambia de herramienta como parte de su rutina.

## Concepciones erróneas

- **«La lengua meta debe dominar desde el primer día.»** En una **revisión sistemática de 24 estudios**, quienes aprendían pedían **frases y explicaciones contextualizadas en su propia lengua como puente hacia la lengua meta**, un uso que los revisores clasifican como una subcapacidad genuinamente nueva y no como una solución improvisada. El apoyo en la lengua materna funcionó como [[scaffolding|andamiaje]] y no como evitación.
- **«La evaluación lingüística con IA está sesgada contra quienes escriben en varias lenguas.»** Aquí el sesgo siguió la **línea base humana y no al modelo**: el juicio comparativo basado en LLM sobre **escritura informativa de los cursos 3.º a 6.º convergió con las rúbricas de los investigadores (r = .59–.73)** y mostró el mismo patrón que las personas evaluadoras. Eso no es evidencia de justicia en términos absolutos, sino de que el modelo no introdujo una nueva distorsión sobre la existente.
- **«La salida con calidad de traducción es la parte útil.»** El uso de puente es explicativo y situado, no sustitutivo. Una herramienta que reemplaza la producción propia de quien aprende elimina la práctica que el puente debía habilitar.
