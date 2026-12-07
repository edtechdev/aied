---
title: "Knowledge Spaces"
created: "2026-11-28T10:30:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "Un conjunto gratuito y con licencia MIT de diez habilidades de agente para Claude Code que convierte los materiales de un curso en un grafo de conocimiento de la Teoría de los Espacios de Conocimiento, en evaluaciones adaptativas y en planes de enseñanza personalizados."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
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
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**Knowledge Spaces** es un conjunto de diez habilidades de agente para Claude Code del Instituto de Ciencia de Datos de Vanderbilt que implementa un pipeline completo de la Teoría de los Espacios de Conocimiento sobre los materiales propios de un curso. Basta con darle un programa de asignatura, un libro de texto o un documento de estándares para que las habilidades extraigan ítems de conocimiento atómicos, propongan relaciones de prerrequisito, construyan los estados de conocimiento factibles y usen después esa estructura para la evaluación adaptativa y la planificación de la enseñanza. La salida es un [[knowledge-graph|grafo de conocimiento]] en JSON.

## Qué puede hacer con él

Cuatro fases organizan las habilidades. El análisis de dominio extrae ítems y descompone objetivos de aprendizaje; la construcción de la estructura arma la relación de prerrequisito y enumera estados factibles, franjas y rutas de aprendizaje; la aplicación cubre la evaluación adaptativa con BLIM o PoLIM, la generación personalizada de materiales y la planificación de clases justo a tiempo; y el mantenimiento actualiza la estructura cuando cambia un [[curriculum-design|currículo]]. Una habilidad de validación comprueba propiedades matemáticas y educativas antes de que se use la estructura. El proyecto fundamenta el pipeline en la Teoría de los Espacios de Conocimiento, la KST basada en competencias, el Análisis Formal de Conceptos y el Diseño Centrado en la Evidencia, con una bibliografía de más de 60 referencias.

## Para quién es

Profesorado que quiere ver la estructura de prerrequisitos que hay detrás de un curso, [[learning-design|diseñadores instruccionales]] que construyen itinerarios [[adaptive-learning|adaptativos]] y desarrolladores que necesitan un modelo con fundamento en lugar de un etiquetado ad hoc. El personal investigador puede usar el pipeline para generar estructuras de estudio, pero debería tratar los grafos resultantes como hipótesis y no como modelos de dominio validados.

## Notas y advertencias

El repositorio tiene licencia MIT y es gratuito de clonar, pero no es una herramienta autónoma: requiere la CLI de Claude Code y Python 3.9 o posterior, y usar las habilidades consume uso de modelos de Anthropic, de modo que el software es gratuito mientras la inferencia no lo es. Claude actúa como persona experta de dominio al proponer prerrequisitos, y la habilidad de validación comprueba propiedades matemáticas y educativas internas, no si esas relaciones son correctas para un currículo concreto; el profesorado sigue teniendo que revisar el grafo. El proyecto es joven —tres commits, ninguna versión publicada y 35 estrellas y 5 bifurcaciones al comprobarlo el 27 de noviembre de 2026— y sus propias notas de contribución enumeran la validación empírica con datos reales de estudiantado y la integración con el LMS como trabajo pendiente.

## Conceptos conectados

[[adaptive-learning|Aprendizaje adaptativo]], [[knowledge-graph|grafo de conocimiento]], [[assessment|evaluación]], [[personalized-learning|aprendizaje personalizado]], [[learning-analytics|analítica del aprendizaje]], [[curriculum-design|diseño curricular]], [[intelligent-tutoring|tutoría inteligente]]
