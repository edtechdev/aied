---
title: "Vibe-Coding Center"
created: "2026-11-13T14:12:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "Una guía de campo para docentes que quieren construir un sitio educativo estático con un asistente de programación con IA: cuatro archivos Markdown de instrucciones para el diseño, la seguridad, la privacidad del estudiantado y la reparación, además de una biblioteca de habilidades listas para agentes y un paquete descargable."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**Vibe-Coding Center** es la guía de campo gratuita de Miguel Guhlin para un [[teacher-role|docente]] que quiera [[vibe-coding|construir con vibe-coding]] un pequeño sitio educativo estático con un asistente de programación con IA —una tarjeta de salida, un cuestionario, un portafolio de clase— sin publicar junto a él una clave de API expuesta o datos del estudiantado.

## Qué puede hacer con él

Cuatro archivos de instrucciones concentran la orientación: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` y una cuarta guía más reciente, Vibe-Code Rescue, para estabilizar un proyecto que no deja de romperse. Descárguelos en la raíz de un proyecto junto a un `PROJECT_BRIEF.md` completo que registre qué está construyendo y a quién sirve, y pida después al asistente que lea y aplique los cuatro; la guía es explícita en que la presencia no es activación, así que los archivos tienen que nombrarse en la petición. Guías legibles explican cada uno de ellos, incluido un recorrido «cuatro comprobaciones antes de compartir»: recoger menos datos del estudiantado, inspeccionar una clave de API expuesta, ajustar el diseño de una herramienta a su tarea de aprendizaje, y reproducir y reparar un error antes de confiar en la corrección.

Junto a las guías hay una biblioteca de 25 habilidades reutilizables que cubren flujos de trabajo de aprendizaje, escritura, evidencia y desarrollo de aplicaciones, cada una en Markdown con un prompt de configuración y un prompt de uso, además de bocetos conceptuales e ilustraciones principales que sugieren aplicaciones acabadas en lugar de proporcionarlas. Cada habilidad también puede crearse dentro de un proyecto como habilidad de agente. El paquete completo contiene las cuatro guías destacadas, 29 archivos de habilidades listos para agentes contando las propias guías, los archivos de referencia y de procedencia de SecureVCC, ejemplos de punteros para AGENTS.md y CLAUDE.md, el arte principal y los dos explicativos visuales, y el código fuente del sitio con scripts de revisión de recursos y de reconstrucción. Junto a la descarga se incluye un manifiesto SHA-256, y la lectura no requiere cuenta.

La página complementaria de [ejemplos de EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) muestra los resultados como herramientas estáticas que funcionan y no como capturas de pantalla: un generador de tarjetas de salida que escribe una pregunta en un nivel elegido de la taxonomía SOLO, un portafolio del estudiantado que es un único archivo HTML en GitHub Pages y una biblioteca de recursos de desarrollo profesional con búsqueda, todo ejecutándose en el cliente y sin inicio de sesión en un LMS.

## Para quién es

Docentes y [[learning-design|diseñadores instruccionales]] de [[k-12|K-12]] y [[higher-ed|educación superior]] que saben describir la herramienta que quieren y están dispuestos a comprobar lo que produjo el asistente. También encaja en un departamento que quiere una lista de verificación compartida antes de que alguien publique una herramienta dirigida al estudiantado, y en el profesorado que enseña [[ai-literacy|alfabetización en IA]] construyendo en lugar de criticando.

## Notas y advertencias

El centro ofrece orientación, no un producto de cumplimiento normativo: la guía educativa separa las salvaguardas de ingeniería de la revisión jurídica y de la autorización del centro, de modo que una revisión de ingeniería no sustituye a ninguna de las dos. La guía de seguridad pide evidencia de la fuente y pruebas sintéticas seguras en lugar de tratar un botón oculto, un inicio de sesión que funciona o un informe limpio de un escáner como prueba de que la información privada está protegida. Reconstruir las páginas HTML publicadas requiere Python y la dependencia indicada en `requirements.txt`, que es una dependencia de compilación y no de quien visita el sitio. El repositorio tiene licencia MIT, mientras que las ilustraciones de terceros y los proyectos enlazados conservan sus propios términos, documentados en `CREDITS.md`; el sitio atribuye el refinamiento del diseño a unslop, de Damir Sokolovsky, bajo CC BY 4.0.