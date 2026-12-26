---
title: "DeepTutor"
created: "2026-09-27T03:01:09-04:00"
updated: "2026-12-25T18:20:39-05:00"
type: resource
summary: "Open DeepTutor es un espacio de trabajo de aprendizaje agéntico, de código abierto y centrado en lo local, para tutoría, toma de notas, rutas de dominio, lectura y práctica, con memoria de quien aprende inspeccionable y recuperación multimotor."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring, deeptutor-open-source-tutor-checks-work]
source_updated: "2026-12-20T06:55:36-05:00"
translation_of: resources/deeptutor
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**DeepTutor** —ahora distribuido como **Open DeepTutor**— es la implementación de código abierto y centrada en lo local del marco de tutoría evaluado en [[zhao-deeptutor-agentic-personalized-tutoring-2026|el estudio de DeepTutor]], y ha crecido mucho más allá del alcance de aquel artículo hasta convertirse en un espacio de trabajo de aprendizaje nativo de agentes. El sitio del proyecto es deeptutor.info y el código fuente está en GitHub. La tutoría, la generación de preguntas, la práctica de dominio, la lectura y los cuadernos comparten un mismo entorno de ejecución y un mismo contexto de sesión, de modo que el perfil de quien aprende que se construye al resolver problemas condiciona las explicaciones y los elementos de práctica que vienen después.

## Qué puede hacer con ella

Ocho lugares organizan el espacio de trabajo: Workspaces, Chat, Calendar, Notebook, Learning y Resources siguen al espacio de trabajo activo, mientras que Partners y Personalization pertenecen a la cuenta. Chat ejecuta un único bucle de agente en modos que incluyen Chat, Ask Questions, Quiz, Research, Visualize y Solve, usando bases de conocimiento, libros, cuadernos, bancos de preguntas, personas y habilidades reutilizables. Learning reúne Books, Mastery Paths, Reading y Practice, con conversaciones vinculadas a la actividad y evidencia de dominio asociada a un mapa de puntos de conocimiento. Notebook —el espacio Co-Writer renombrado— convierte fuentes en páginas y bloques; quienes aprenden pueden importar texto de Word, Markdown o PDF, comentar un pasaje con el asistente integrado en el cuaderno Dito, insertar registros de Favorites y exportar páginas a Markdown o Word, o exportar tarjetas a Anki.

Las bases de conocimiento fundamentan las respuestas con citas enlazadas a las fuentes. Cada base puede usar LlamaIndex, PageIndex, GraphRAG, LightRAG, LightRAG Server, WeKnora, Tencent IMA, MarginNote 4, Kiwix o un vault de Obsidian vinculado. La memoria es inspeccionable en lugar de opaca: los rastros L1, los hechos L2 y la síntesis L3 son visibles y editables, con un Memory Graph que enlaza cada resumen con la evidencia que lo respalda. Partners y subagentes pueden consultar agentes en vivo como Claude Code, Codex y Grok CLI, o ejecutar Partners persistentes con su propia memoria, recursos y canales de mensajería. Un binario `deeptutor` expone un REPL de terminal y una interfaz nativa de agentes, y las habilidades se pueden instalar desde los registros EduHub y ClawHub junto con personas, servicios MCP y aplicaciones CLI.

## Para quién es

Profesorado de educación superior, investigadores y estudiantes autodirigidos que quieren un espacio de trabajo de [[intelligent-tutoring|tutoría inteligente]] centrado en lo local con una memoria de quien aprende legible, además de desarrolladores que construyen sobre el mismo entorno de ejecución. Las instituciones que necesitan mantener los datos de quienes aprenden y el acceso a los modelos en local pueden ejecutarlo con sus propias claves de proveedor. Las instalaciones desde el código fuente usan Python 3.11–3.14 y Node.js 22 LTS; las compilaciones de escritorio incluyen el entorno de ejecución, y las vías de PyPI y Docker se documentan en deeptutor.info.

## Notas

Con licencia Apache 2.0, en la versión 1.7.7 a fecha de diciembre de 2026 (publicada el 12 de diciembre), y el sitio del proyecto informa de unas 68.000 estrellas en GitHub. La serie 1.7 añadió instalación modular, el renovado espacio de trabajo de aprendizaje, bloques de cuaderno con Dito, lecciones en vídeo narradas, vistas previas de PDF citados, colas de seguimiento e importación de Markdown/PDF en los cuadernos. La evaluación publicada que lo respalda —una mejora media del 10,8 % en las métricas personalizadas frente a bases de referencia sólidas y un razonamiento agéntico general un 29,4 % más fuerte en cinco modelos de base, sobre el benchmark TutorBench— se resume en [[zhao-deeptutor-agentic-personalized-tutoring-2026|la página del artículo]], cuyas limitaciones también se aplican aquí. Como en cualquier pila de IA de código abierto, usted aporta las claves de los proveedores de modelos; las compilaciones de escritorio preliminares para Windows no están firmadas y pueden activar una advertencia de SmartScreen, y los mantenedores dicen que no hay un producto en línea de pago.
