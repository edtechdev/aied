---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
type: resource
summary: "Creador de cursos autoalojado y de código abierto que convierte un tema o documentos subidos en lecciones, ejercicios, un tutor con fuentes y interfaces generadas al vuelo con OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**SkillNet** es un sistema de cursos adaptativos [[open-source|de código abierto]] del proyecto ANFAIA, publicado bajo Apache 2.0 y ejecutado en su propia infraestructura con Docker. Le da un tema o sube material PDF, DOCX, Markdown o TXT; construye un curso con lecciones y ejercicios, lo dota de un tutor que recupera las fuentes inscritas y devuelve la procedencia, y registra inscripciones, intentos y dominio. El sitio etiqueta la versión como en desarrollo.

## Qué puede hacer con él

La parte distintiva es la interfaz. SkillNet compone cada experiencia de aprendizaje con [OpenUI](https://github.com/thesysdev/openui), un marco de interfaz generativa cuyo OpenUI Lang es un formato compacto y centrado en el flujo para el marcado de interfaz emitido por el modelo; una biblioteca de componentes se convierte en instrucciones de prompt y un renderizador dibuja el resultado a medida que llegan los tokens. SkillNet fija los paquetes reales, `@openuidev/react-lang@0.2.9` y `@openuidev/lang-core@0.2.10`, en versiones exactas, genera el prompt desde su propio catálogo de componentes de interfaz en un paso de compilación y renderiza el dialecto devuelto sobre componentes que él mismo registra. Su documento de adaptación mantiene apagada la capa reactiva: sin proveedor de herramientas, sin acciones, sin actualizaciones de estado que vuelvan al modelo, así que las interfaces varían por estudiante pero no conversan entre sí. Los componentes de aprendizaje provienen de un subconjunto fijado de Didact, una biblioteca de componentes React creada para la enseñanza. Cuando se configuran proveedores, también genera pódcasts, infografías, presentaciones y vídeos narrados, y una API REST junto con adaptadores A2A y MCP opcionales permiten que otras herramientas lo controlen.

## Para quién es

Equipos de [[adaptive-learning|aprendizaje adaptativo]] que quieren inspeccionar y alojar toda la pila en lugar de llamar a una API; docentes y diseñadores de cursos que prefieren subir sus propios materiales a empezar desde un modelo en blanco; y desarrolladores interesados en la [[generative-ai|interfaz generativa]] como patrón de trabajo, ya que este es un producto de aprendizaje publicado que renderiza interfaces generadas por el modelo en lugar de texto generado por el modelo. También sirve para la incorporación en organizaciones, que el sitio enumera junto con las aulas y el estudio individual.

## Notas y advertencias

El autoalojamiento es el modelo de acceso: el software es gratuito, pero la inferencia del modelo corre por su cuenta, mediante un proveedor compatible con OpenAI o un modelo local. OpenUI está en una API 0.2.x que sus propios integradores esperan que se rompa, por eso SkillNet fija versiones exactas y mantiene una prueba de deriva. Que la capa reactiva esté desactivada es un límite real para la [[personalized-learning|personalización]]: el sistema puede cambiar qué interfaz ve un estudiante, no dejarle actuar a través de ella y devolver eso como dato. El planteamiento del propio sitio es que generar buenas experiencias interactivas sigue siendo caro y lento, y que los primeros ejemplos son demostraciones y no una capacidad general.

## Conceptos conectados

- [[generative-ai|IA generativa]]
- [[adaptive-learning|Aprendizaje adaptativo]]
- [[personalized-learning|Aprendizaje personalizado]]
- [[open-source|Código abierto]]
