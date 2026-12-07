---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "Una plataforma de alojamiento de uso gratuito de Tony Vincent donde el profesorado publica aplicaciones web de aula generadas por IA, las comparte por enlace o código QR y explora cientos de aplicaciones creadas por otros docentes."
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/teacher-hive
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**Teacher Hive** es una plataforma de alojamiento y compartición de aplicaciones de aula creadas por el profesorado, construida por Tony Vincent. Su premisa es que la parte difícil de la IA en el aula ya no es conseguir que un modelo escriba una pequeña aplicación, sino encontrar un lugar donde se ejecute en una red escolar y sea fácil de abrir para el estudiantado. El profesorado pega o sube un único archivo HTML producido por ChatGPT, Claude o Gemini, y Teacher Hive lo sirve en un enlace público corto con un icono y un código QR. Explorar, guardar, seguir y publicar son gratuitos; un nivel Pro de pago amplía los límites de almacenamiento y de aplicaciones.

## Qué puede hacer con ella

**Explore** las aplicaciones publicadas por colección (descansos mentales, artes del lenguaje, matemáticas, ciencias, estudios sociales, herramientas docentes), y después **publique** una aplicación pegando HTML y añadiendo un nombre, una descripción, un icono y la atribución de IA. Cada aplicación obtiene una página de información con un botón de inicio y visualización del código QR, y se abre sin marca ni inicio de sesión del estudiantado. Una capa opcional de **Superpowers** añade respuestas guardadas, llamadas a la IA, correo y almacenamiento de archivos, medidos según el plan. Para una sola aplicación que no necesita galería, dos alternativas gratuitas funcionan por arrastrar y soltar: [Cloudflare Drop](https://www.cloudflare.com/drop/) publica una carpeta, un zip o un único archivo HTML en una URL de workers.dev sin cuenta, siempre que el despliegue se reclame en un plazo de 60 minutos, y [Netlify Drop](https://app.netlify.com/drop) publica las mismas entradas en un enlace público con su plan gratuito.

## Para quién es

El público principal es el profesorado de K–12 que ha usado la [[generative-ai|IA generativa]] para construir una pequeña herramienta y necesita un lugar fiable donde alojarla; la plataforma está diseñada para el [[vibe-coding|vibe coding]] y no para desarrolladores. Los diseñadores instruccionales y los formadores de profesorado pueden usar las colecciones como ejemplos y como una forma de bajo riesgo de construir [[teacher-ai-competency|competencia del profesorado en IA]].

## Notas y advertencias

Member y Builder son gratuitos (Builder: 50 aplicaciones, 50 MB); Pro cuesta \$10 al mes o \$60 al año para 500 aplicaciones. El acceso es freemium.

La privacidad es la afirmación más sólida, pero traslada la responsabilidad al profesorado. Teacher Hive no crea cuentas de estudiantado, no pide información personal a los estudiantes y no ejecuta scripts de [[learning-analytics|analítica]] ni de publicidad dentro de las aplicaciones publicadas. Como las aplicaciones son públicas por enlace, los términos hacen responsable al profesorado de garantizar que sus aplicaciones no recojan nombres, correos electrónicos, identificadores de estudiante ni ubicación. La cobertura de accesibilidad (WCAG 2.2 AA) se aplica a las páginas propias de Teacher Hive, no a las aplicaciones creadas por el profesorado, que no están probadas. No se declara ninguna licencia de [[open-source|código abierto]], y no se garantizan la disponibilidad ni la retención de datos.
