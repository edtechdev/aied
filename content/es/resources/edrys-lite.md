---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-07T17:59:55-05:00"
type: resource
summary: "Un aula de laboratorio remoto de código abierto y basada en el navegador: los estudiantes se unen mediante un enlace, comparten equipo real en una estación y trabajan juntos en salas, con un servidor de desarrollo local que permite a un agente de IA construir el laboratorio y a un agente tutor responder a los estudiantes mientras se desarrolla la clase."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**edrys-Lite** es un aula de laboratorio remoto que se ejecuta íntegramente en el navegador. Un [[teacher-role|docente]] escribe una clase como un archivo `lab.yml` que nombra sus salas, estaciones y módulos; los estudiantes abren un enlace, y quien ocupa la estación comparte equipo real —un Arduino, un robot, un instrumento serie— con todos los de la sala mediante una conexión entre pares. No hay nada que instalar en un servidor, ni base de datos, ni cuenta: la identidad es un par de claves generado en el navegador, y el estado de la clase se sincroniza con un CRDT para que dos estudiantes que editan el mismo código no se sobrescriban.

Donde una red bloquea WebRTC, la clase puede recurrir a un relé WebSocket, que es la única pieza de infraestructura que una institución podría necesitar ejecutar por su cuenta.

## Qué puede hacer con él

Una **estación** es una pestaña del navegador asociada a hardware. Una **sala** agrupa a los estudiantes y puede moverse, dividirse en subgrupos o bloquearse para que solo el docente mueva a la gente entre ellas. Un **módulo** es un panel —un editor, una terminal, un trazador serie, una superficie de vídeo, un cuestionario— y los módulos se comunican entre sí mediante una pequeña API en tiempo real, de modo que las mediciones de una estación pueden aparecer en el gráfico de un estudiante y el código de un estudiante puede ejecutarse en la placa de la estación. El proyecto incluye una biblioteca de módulos y plantillas de laboratorio: sistemas embebidos para un curso de la TU Bergakademie Freiberg, robótica ROS2, una plantilla inicial web-serial y una plantilla para Arduino Alvik.

Esto lo convierte en un [[virtual-labs|laboratorio remoto]] para las clases que sí tienen hardware pero no el suficiente, en lugar de un [[simulation|simulador]]. El aparato sigue siendo real; lo que se traslada en línea es el banco, la cola y la sala.

### Los dos agentes

El proyecto añadió una capa de IA a finales de 2026, y los dos agentes son deliberadamente asimétricos.

**Un agente docente** se ejecuta en el servidor de desarrollo local (`edrys-dev`) y es tu propio agente de programación —Claude Code o Copilot— conectado por MCP. Edita `lab.yml` y tus módulos desde un panel de chat anclado junto a la clase en vivo, y puede leer la clase en ejecución: salas, usuarios, qué módulo envió qué mensaje y los errores de tu propio código. Un botón «Ejecutar» conectado a nadie se hace visible como un mensaje que nunca llegó, en lugar de ser una conjetura a partir de la configuración.

**Un [[pedagogical-agent|agente tutor]]** se ofrece a los estudiantes con un botón en la barra de la clase. Responde preguntas sobre el laboratorio en el idioma del estudiante, dando pistas en lugar de soluciones, y lee el `lab.yml` actual y lo que compartan los módulos de la sala de ese estudiante. Un `tutor.md` junto al archivo del laboratorio lo orienta —«la tarea 2 va de los valores de retardo, no des las cifras»— y los estudiantes nunca reciben ese archivo.

Cada pregunta inicia un proceso separado sin herramientas, sin servidores MCP y sin ninguna de tus configuraciones, en una carpeta vacía, de modo que un estudiante no puede llegar a tus archivos ni a tu shell a través del tutor. Para los agentes que no tienen un único interruptor de «sin herramientas», el servidor desactiva cada herramienta y descarta cualquier respuesta que haya usado una de todos modos. Se aplican límites de frecuencia por estudiante y por hora, y también por clase, el chat va cifrado entre el navegador y la pestaña del docente, y se avisa a los estudiantes de que responde una IA y de que el docente puede leer la conversación.

## Para quién es

Cursos que ya poseen aparatos y no pueden sentar a todos ante ellos: sistemas embebidos, robótica, control e instrumentación, y la versión escolar del mismo problema, en la que un solo Arduino atiende a una clase. También es para desarrolladores que quieren construir módulos de laboratorio en lugar de una plataforma: los módulos son componentes web corrientes y el archivo de la clase es un breve documento YAML.

## Notas y advertencias

El software es gratuito bajo la Mozilla Public License 2.0. **Los agentes no son gratuitos en el mismo sentido**: cada pregunta consume crédito en la cuenta con la que el agente tenga la sesión iniciada, y responder a una clase con un plan personal de Claude o [[generative-ai|ChatGPT]] puede incumplir sus términos, así que una clase necesita una clave de API. El tutor requiere Node.js 20 o posterior y un agente de programación local, lo que significa que la máquina del docente forma parte del aula: la pestaña debe permanecer abierta mientras los estudiantes trabajan.

Los límites son honestos. El tutor no puede ver la pantalla ni la terminal de un estudiante, así que le pide que pegue la salida. `tutor.md` no es un almacén de secretos, porque un estudiante decidido puede convencer al tutor de que lo repita. Ambos agentes cometen errores, y el proyecto lo dice: prueba el laboratorio como estudiante en un segundo navegador primero, lee cualquier código que haya escrito un agente antes de que se ejecute en una estación y vigila las preguntas durante las primeras sesiones.

La plataforma se describe en un capítulo de congreso: Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Ese capítulo no es de acceso abierto, así que todo lo anterior procede de la documentación, los repositorios y el blog del propio proyecto; su resumen describe la misma arquitectura —WebRTC para el transporte, Yjs para el estado distribuido, el diseño sin servidor defendido como escalabilidad y resiliencia, y el intercambio de módulos como REA—.

## Por qué encaja junto a los laboratorios virtuales y remotos

Es una implementación concreta de la disposición que la literatura describe una y otra vez y rara vez construye: aparato real, acceso remoto, varios estudiantes sobre un mismo equipo y ningún servidor que mantener. También lleva la [[pedagogy|pedagogía]] de la misma manera que un banco de laboratorio —el trabajo de diseño está en el archivo de la clase y en las tareas, no en la plataforma—, que es la brecha que señala la [[meta-analysis-systematic-review|revisión de alcance]] sobre laboratorios remotos. Y sitúa la asistencia de [[llm|LLM]] donde esa literatura es más escasa, dentro de la sesión de laboratorio y no al lado de ella, con una separación explícita entre el agente que construye y el agente que ayuda.
