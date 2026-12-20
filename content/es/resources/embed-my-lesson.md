---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "Una aplicación y un conector de código abierto para ChatGPT, Claude y Grok que convierte una lección descrita en una actividad H5P reproducible —cualquiera de 55 tipos de contenido— dentro de la respuesta del chat, y devuelve un archivo .h5p para Moodle o WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**EmbedMy Lesson** lleva la creación de H5P dentro de un chat de IA. Describa un cuestionario, un vídeo interactivo o un escenario ramificado y la respuesta trae una actividad que funciona ahí mismo, además de un archivo `.h5p` para Moodle, WordPress o cualquier otro sitio H5P. Funciona como conector para ChatGPT, Claude y Grok; la dirección para un chat que admite conectores personalizados es `https://mcp.embed-my.org/mcp`.

## Qué puede hacer con ella

**Crear una [[formative-assessment|evaluación formativa]] sin instalar H5P.** Una actividad H5P suele necesitar un sitio H5P donde crearla. Aquí la actividad la escribe el chat y se construye en el navegador, así que un cuestionario de cinco preguntas, una tarea de arrastrar palabras, un conjunto de tarjetas de diálogo o un libro interactivo llega en la respuesta sin nada que alojar. La aplicación conoce 55 tipos de contenido H5P, los pide por su nombre o elige uno a partir de una descripción.

**Convertir su propio material en una actividad.** El punto de partida puede ser un tema, texto pegado, un PDF o un vídeo de YouTube o Vimeo. Con el vídeo, el chat no ve el clip: usted indica su duración y lo que dice, y él coloca preguntas en momentos que después comprueba reproduciendo la actividad entera.

**Llevarse el resultado a otro sitio.** Cada tarjeta descarga un paquete `.h5p` estándar, así que un artefacto hecho en un chat puede distribuirse a través del [[learning-design|diseño de cursos]] y el LMS de la propia institución.

**Iterar pidiendo.** «Haz más fácil la segunda pregunta» produce una tarjeta nueva con la actividad cambiada en lugar de una sesión de edición.

## Para quién es

Profesorado y diseñadores instruccionales que quieren interactividad al estilo H5P pero no un servidor, ni instalar un plugin, ni aprender un editor H5P. También encaja con quien ya usa [[generative-ai|IA generativa]] para material de clase y quiere la salida en un formato portátil y no en una pared de texto. Una aplicación de chat que acepte conectores es el único requisito, y esa suscripción es el coste real.

## Notas y advertencias

Es gratuito, tiene licencia MIT y no necesita cuenta; el sitio dice que los archivos se quedan en el dispositivo y que el servidor no guarda nada, con detalles en su página de privacidad. La afirmación de eficiencia —que alrededor del 70% de una actividad la escribe la construcción en el navegador, 1,730 tokens frente a 5,680 para la misma lección pedida sin más— es la medición propia del proyecto sobre la salida del [[llm|modelo]], útil como orientación y no como referencia. Las preguntas generadas son del chat, así que cada actividad hay que comprobarla antes de que el alumnado la vea. Los paquetes se construyen con bibliotecas H5P actuales y necesitan Moodle 4.5.11, 5.0.7, 5.1.4 o posterior, o el plugin H5P para WordPress 1.17 o posterior. El sitio no está afiliado a H5P Group.

## Conceptos conectados

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
