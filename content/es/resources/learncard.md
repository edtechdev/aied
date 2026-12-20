---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Un monedero, un SDK y una red de código abierto para W3C Verifiable Credentials, con una CLI y una skill para agentes con la que emitir insignias, y un conector MCP que permite a Claude o ChatGPT leer las credenciales de un estudiante y guardar resúmenes de sesión como registros verificables."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**LearnCard** es el intento de código abierto de la Learning Economy Foundation por un [[learner-identity|registro de aprendizaje permanente]] que apoya el [[lifelong-learning|aprendizaje a lo largo de la vida]], que guarda quien aprende y no la institución: una aplicación de monedero para web, iOS y Android, además de un SDK y una red para emitir W3C Verifiable Credentials, normalmente Open Badges 3.0, de modo que una insignia obtenida en un sistema pueda verificarse en otro sin llamar al emisor.

## Qué puede hacer con ella

**Emitir una credencial a cualquiera con una dirección de correo.** El flujo es emisor → credencial → titular → verificador. `send()` entrega a un perfil, a un DID o a un correo o teléfono mediante una Universal Inbox que da al destinatario un enlace de reclamación; al reclamarla, la credencial se guarda cifrada bajo un DID que controla el titular. El emisor puede marcar el estado de una credencial pero no puede llegar a la copia de los datos del titular.

**Dar a un asistente de IA el registro real de quien aprende.** El conector MCP en `https://mcp.learncard.ai/` permite que Claude (Pro o superior) o ChatGPT (Plus o superior) lean las credenciales de un estudiante con su consentimiento, de modo que la tutoría pueda apoyarse en lo que la persona ha hecho de forma demostrable, y guardar un resumen de la sesión como credencial verificable. Quien aprende aprueba el acceso al conectar y puede desconectarlo.

**Construir con él desde un agente.** `npx @learncard/cli skill install` escribe una skill de LearnCard en un proyecto de Claude Code, Cursor o Codex, y la documentación publica `llms.txt`, `llms-full.txt` y cualquier página como `.md`. La CLI devuelve una línea JSON por comando, rechaza escrituras sin `--write`, y la guía para agentes es inequívoca: quedarse en `--network staging`, no preguntar nunca, no imprimir nunca la semilla.

**Usar las partes de [[open-source|código abierto]] sin las alojadas.** El monedero, el SDK y los componentes de red están en un repositorio MIT; la plataforma hermana, LearnCloud, es un servicio LER alojado.

## Para quién es

Secretarías y oficinas de registro, diseñadores de programas y equipos de [[edtech-platform|plataforma]] que quieren microcredenciales portátiles; desarrolladores que construyen tutores o paneles sobre registros de aprendizaje; estudiantes que quieren un solo monedero para centros, clubes y empleadores.

## Notas y advertencias

Las funciones orientadas a la IA se apoyan en niveles de pago del chat, y el conector lee un monedero solo si quien aprende lo concede. Emitir en producción es una acción en el mundo real: la documentación para agentes dice que un envío no se puede recuperar, y la semilla en el `.env` de una carpeta es toda la autoridad del emisor, así que la regla de staging primero de la CLI no es ceremonia. Las insignias digitales tienen una larga historia de baja adopción, y un formato estándar resuelve la verificación, no si alguien verifica.

La misma fundación gestiona LearnCloud, ScoutPass (el monedero de World Scouting, que según ella emitió más de 70,000 insignias en su primera semana), SuperSkills! con la LEGO Foundation, Metaversity, Skills Bridge y el Internet of Education.

## Conceptos conectados

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
