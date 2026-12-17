---
title: "Kit de herramientas de investigación ES-LLMs"
created: "2026-11-28T10:30:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "El kit de reproducibilidad con licencia MIT de la arquitectura de tutoría ES-LLMs: reglas pedagógicas, un banco de pruebas de seguridad de 24 escenarios, un simulador de estudiantado sintético, rúbricas de evaluación y un juez multi-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**ES-LLMs Research Toolkit** es el repositorio oficial de reproducibilidad de la arquitectura de [[intelligent-tutoring|tutoría inteligente]] descrita en [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], que separa las decisiones [[pedagogy|pedagógicas]] de la redacción de una respuesta. El código tiene licencia MIT y está organizado como un kit de investigación y no como un tutor desplegable: contiene el orquestador basado en reglas y los agentes especializados, un banco de pruebas de [[pedagogical-safety|seguridad pedagógica]] de 24 escenarios, un [[simulation|simulador]] de Monte Carlo con cuatro arquetipos de estudiantado sintético, un juez multi-LLM con una rúbrica de siete dimensiones y los materiales de evaluación humana empleados en el artículo.

## Qué puede hacer con él

La carpeta `benchmark` contiene el conjunto de seguridad de 24 escenarios, incluidos casos de abuso de pistas y de distracción fuera de tema, en JSON. El `simulator` ejecuta lotes grandes de sesiones sintéticas de estudiantado a partir de parámetros de BKT. El `evaluator` contiene los prompts del juez y un script para puntuar registros de diálogo con seis modelos de frontera, mientras que `metrics` calcula la eficiencia de las pistas y el cumplimiento de las restricciones. La carpeta `evaluation` incluye la rúbrica humana, y la carpeta `examples` reúne puntuaciones anonimizadas de personas expertas y salidas de simulación. Un cuaderno de Colab demuestra el pipeline, y el repositorio enlaza un entorno de pruebas público.

## Para quién es

Personal investigador que quiera reproducir o impugnar las comparaciones del artículo, y desarrolladores que construyen un tutor de [[llm|LLM]] con muchas restricciones y buscan un ejemplo desarrollado de un orquestador determinista con un único paso de renderizado. El personal de diseño instruccional puede leer las reglas y las [[rubrics|rúbricas]] para ver cómo es una política de tutoría [[agentic-ai|multiagente]] auditable, pero el repositorio no es una aplicación lista para un curso.

## Notas y advertencias

El kit es un prototipo de investigación, no una integración con un LMS ni un servicio de tutoría alojado. Para ejecutarlo se necesita Python y, para el juez de LLM y el renderizador, claves de API de proveedor; la licencia MIT cubre el código y no el uso de los modelos. El entorno de pruebas y los datos de evaluación son una publicación de los propios autores, y el repositorio no tenía versiones etiquetadas y sí dos estrellas al comprobarlo el 27 de noviembre de 2026, así que conviene tratarlo como un paquete de reproducibilidad temprano y no como un producto mantenido. El banco de pruebas y las rúbricas codifican las reglas pedagógicas de este artículo; usarlos para juzgar a otro tutor supone que esas reglas son el estándar correcto, que es justamente la pregunta que debería poner a prueba una evaluación independiente.

## Conceptos conectados

[[intelligent-tutoring|Tutoría inteligente]], [[llm|grandes modelos de lenguaje]], [[agentic-ai|IA agéntica]], [[knowledge-tracing|seguimiento del conocimiento]], [[assessment|evaluación]], [[explainable-ai|IA explicable]]
