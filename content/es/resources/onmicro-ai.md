---
title: "OnMicro.AI"
created: "2026-09-27T02:34:03-04:00"
updated: "2026-10-24T08:38:48-04:00"
type: resource
summary: "Un constructor sin código que permite al profesorado crear aplicaciones de IA acotadas, publicarlas mediante un enlace, integrarlas en un LMS a través de LTI y ver cómo las usa el estudiantado."
url: https://onmicro.ai/
source_code: https://github.com/onmicroai/micro_ai
author: "The OnMicro.AI project"
resource_type: [custom app builder, application, collection of tools]
access: [freemium]
license: "AGPL-3.0"
last_verified: "2026-09-23"
foundations: [ai-literacy, ai-education]
pedagogy: [scaffolding, active-learning]
technology: [open-source, edtech-platform]
audience: [instructors, instructional designers, administrators]
level: [higher ed]
confidence: high
connected_resources: [vibes-diy]
translation_of: resources/onmicro-ai
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
source_updated: "2026-10-24T08:37:08-04:00"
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
connected_concepts: [teacher-ai-competency, learning-design, open-source, intelligent-tutoring, scaffolding, ai-literacy, edtech-platform]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**OnMicro.AI** es un constructor sin código para la educación que produce aplicaciones de IA acotadas y hechas para un fin concreto, en lugar de un chat abierto. El profesorado diseña un flujo de trabajo estructurado, controla lo que la aplicación acepta y devuelve, la publica como un enlace que el estudiantado puede abrir sin cuentas ni licencias, y después ve el uso agregado, el coste, la satisfacción y la precisión de la propia aplicación.

## Qué puede hacer con ella

Las aplicaciones se pueden integrar en Canvas, Moodle, Blackboard o cualquier [[edtech-platform|plataforma compatible con LTI]], donde las calificaciones y el acceso pueden sincronizarse; entre los ejemplos publicados hay una [[simulation|simulación]] de comunicación con pacientes, una aplicación de retroalimentación sobre casos prácticos que evalúa la comprensión antes de que el estudiantado avance, y un breve desafío de práctica de idiomas. La analítica de uso es la razón que el proyecto da para preferir las aplicaciones a los [[conversational-ai|chatbots]] personalizados: un flujo diseñado se puede observar y revisar, mientras que un chat abierto no. Se pueden seleccionar modelos de los principales proveedores, y la plataforma registra lo que cuesta ejecutar cada aplicación.

## Para quién es

Es adecuado para el profesorado y los diseñadores instruccionales que quieren interacciones acotadas y repetibles, y para los administradores que necesitan una vía de despliegue con soporte. Es un servicio comercial alojado que documenta este repositorio: el código fuente es abierto y la plataforma también se vende por suscripción.

## Notas

El nivel gratuito se limita a 10.000 créditos de IA y tres aplicaciones; las aplicaciones ilimitadas y los modelos avanzados empiezan en el nivel Pro, y la integración LTI, el inicio de sesión único y la analítica avanzada se incluyen en el nivel Enterprise, de modo que las funciones que más necesita una institución son las que llevan aparejado un precio. El repositorio tiene licencia **AGPL-3.0** según su archivo `LICENSE`, lo que importa a quien pretenda autoalojarlo o modificarlo, y su README todavía dice LGPL, de antes de ese cambio, así que conviene leer el archivo de licencia y no el README. Las instituciones también deberían confirmar sus propias condiciones de tratamiento de datos antes de canalizar el trabajo del estudiantado a través de un servicio externo alojado.
