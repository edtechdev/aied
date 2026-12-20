---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Uma carteira, SDK e rede de código aberto para W3C Verifiable Credentials, com uma CLI e uma skill de agente para emitir badges e um conector MCP que permite ao Claude ou ao ChatGPT ler as credenciais de um estudante e salvar resumos de sessão de volta como registros verificáveis."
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
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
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

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**LearnCard** é a tentativa da Learning Economy Foundation de criar, em código aberto, um [[learner-identity|registro de aprendizagem]] que apoia a [[lifelong-learning|aprendizagem ao longo da vida]] e fica com o estudante e não com a instituição: um aplicativo de carteira na web, no iOS e no Android, além de um SDK e uma rede para emitir W3C Verifiable Credentials, normalmente Open Badges 3.0, de modo que um badge resgatado em um sistema possa ser verificado em outro sem consultar o emissor.

## O que você pode fazer com ele

**Emita uma credencial para qualquer pessoa com um endereço de e-mail.** O fluxo é emissor → credencial → titular → verificador. `send()` entrega a um perfil, um DID ou um e-mail ou telefone por meio de uma Universal Inbox que dá ao destinatário um link de resgate; ao resgatar, a credencial é armazenada criptografada sob um DID controlado pelo titular. O emissor pode marcar o status de uma credencial, mas não alcança a cópia dos dados do titular.

**Dê a um assistente de IA o registro real do estudante.** O conector MCP em `https://mcp.learncard.ai/` permite que o Claude (Pro ou superior) ou o ChatGPT (Plus ou superior) leiam as credenciais de um estudante com consentimento, para que a tutoria se apoie no que a pessoa comprovadamente fez — e salve um resumo de sessão de volta como credencial verificável. O estudante aprova o acesso na conexão e pode desconectar.

**Construa com ele a partir de um agente.** `npx @learncard/cli skill install` grava uma skill do LearnCard em um projeto Claude Code, Cursor ou Codex, e a documentação publica `llms.txt`, `llms-full.txt` e qualquer página como `.md`. A CLI retorna uma linha JSON por comando, recusa gravações sem `--write`, e a orientação ao agente é inequívoca: fique em `--network staging`, nunca pergunte, nunca imprima a seed.

**Use as partes [[open-source|código aberto]] sem as hospedadas.** A carteira, o SDK e os componentes de rede ficam em um único repositório MIT; a plataforma irmã, LearnCloud, é um serviço LER hospedado.

## Para quem é

Responsáveis pela secretaria acadêmica, designers de programas e equipes de [[edtech-platform|plataforma]] que querem microcredenciais portáteis; desenvolvedores que constroem tutores ou painéis sobre registros de estudantes; estudantes que querem uma única carteira entre escolas, clubes e empregadores.

## Observações e ressalvas

Os recursos voltados à IA dependem de planos pagos de chat, e o conector só lê uma carteira se o estudante conceder. A emissão em produção é uma ação no mundo real: a documentação do agente diz que um envio não pode ser revogado, e a seed no `.env` de uma pasta é toda a autoridade do emissor, então a regra de começar pelo staging na CLI não é cerimônia. Badges digitais têm um longo histórico de baixa adoção, e um formato padrão resolve a verificação, não se alguém verifica.

A mesma fundação mantém o LearnCloud, o ScoutPass (a carteira da World Scouting, que segundo ela emitiu mais de 70,000 badges na primeira semana), o SuperSkills! com a LEGO Foundation, o Metaversity, o Skills Bridge e a Internet of Education.

## Conceitos conectados

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
