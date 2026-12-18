---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Infraestructura de IA abierta para productos educativos: un grafo de conocimiento de estándares y currículos, evaluadores para puntuar la salida de los LLM, agent skills agnósticas del modelo para flujos de trabajo docentes y Curriculum Sync para cargar currículos en un sistema de gestión del aprendizaje."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**Learning Commons** publica tres herramientas abiertas para incorporar funciones de IA sobre contenido curricular real —un **[[knowledge-graph|grafo de conocimiento]]** de estándares académicos, currículos e investigación en ciencia del aprendizaje, una biblioteca de **Evaluators** para juzgar texto generado y **[[agentic-ai|Agent Skills]]** agnósticas del modelo para flujos de trabajo docentes habituales— y gestiona una plataforma que añade Curriculum Sync para cargar currículos en un [[edtech-platform|sistema de gestión del aprendizaje]].

## Qué se puede hacer con ello

**Alinee el contenido generado con un estándar.** El Knowledge Graph modela estándares, [[curriculum-design|currículos]] e investigación como entidades y relaciones bajo un esquema compartido. Un producto puede consultar el estándar al que debería apuntar un ítem, recorrer relaciones de prerrequisito o fundamentar el contenido de un tutor en el currículo que se supone que enseña, sin construir ni mantener su propia canalización de datos.

**Puntúe la salida generada antes de que el estudiantado la vea.** Los **Evaluators** miden atributos de la [[llm|salida de un LLM]] —complejidad del texto, [[feedback|retroalimentación]], alineación con estándares y habilidades duraderas— y se distribuyen como SDK de Python y TypeScript en npm y PyPI. En la práctica funcionan como una comprobación de regresión cuando cambia un prompt o un modelo, como una comparación entre modelos candidatos o como un filtro sobre ítems y explicaciones generados.

**Empaquete un flujo de trabajo docente con Agent Skills.** Learning Commons publica [Agent Skills](https://github.com/learning-commons-org/agent-skills), habilidades abiertas y agnósticas del modelo que ayudan a los asistentes de IA a producir materiales didácticos de K-12 alineados con estándares agrupando instrucciones, referencias y [[guardrails]] para un flujo de trabajo docente concreto. El conjunto actual cubre cinco tareas: generar una breve comprobación matemática de comprensión, auditar y corregir un plan de lección existente frente a los estándares que cita, diferenciar una lección en niveles de dominio por debajo, en y por encima del nivel esperado, crear un plan de lección alineado con estándares y preparar al profesorado para anticipar las dificultades del estudiantado en una lección existente. Las habilidades usan el formato abierto Agent Skills —instalable con `npx skills add learning-commons-org/agent-skills` y utilizable en Claude Code, Cursor o Codex— y pueden recurrir al Knowledge Graph mediante un servidor MCP opcional. El repositorio incluye rúbricas de evaluación en `evals/`, y la [documentación](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) explica las habilidades y los casos de uso; las habilidades y rúbricas iniciales se desarrollaron conjuntamente con Anthropic.

**Lleve un currículo a un sistema de gestión del aprendizaje.** Curriculum Sync es el paso de plataforma que convierte un mapa de estándares en algo que un curso puede usar realmente en el LMS.

## Para quién es

Desarrolladores que incorporan funciones de IA a productos de currículo y [[assessment|evaluación]], y los equipos de currículo o de estándares que aportan los datos con los que esos productos se alinean. El [[teacher-role|profesorado]] puede usar las Agent Skills por su cuenta, pero el propio encuadre del repositorio es el de infraestructura para quienes publican herramientas.

## Notas y advertencias

Que el [[open-source|código]] sea abierto no vuelve abiertos los datos. El código del Knowledge Graph y de los Evaluators es MIT y el de Agent Skills es Apache-2.0, mientras que cada conjunto de datos lleva su propia etiqueta de acceso —Open, Open + Gated o Gated— y el contenido Gated no está cubierto por las licencias abiertas que cita el repositorio, así que conviene consultar el catálogo de conjuntos de datos antes de dar por hecho el derecho de reutilización. El contenido de los prompts de los evaluadores es CC BY 4.0, pero los corpus anotados CLEAR y PERSUADE 2.0 que utiliza son CC BY-NC-SA 4.0. La plataforma y los conjuntos de datos que hay detrás necesitan una cuenta.
