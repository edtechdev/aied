---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Construtor de cursos de código aberto e auto-hospedado que transforma um tema ou documentos enviados em lições, exercícios, um tutor fundamentado e interfaces geradas na hora com o OpenUI."
url: https://skillnet.es/en/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/en/
resource_type: [application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**SkillNet** é um sistema de cursos adaptativo de [[open-source|código aberto]] do projeto ANFAIA, lançado sob Apache 2.0 e executado na sua própria infraestrutura com Docker. Você dá a ele um tema ou envia material em PDF, DOCX, Markdown ou TXT; ele constrói um curso com lições e exercícios, o equipa com um tutor que recupera as fontes inscritas e devolve proveniência, e registra inscrições, tentativas e domínio. O site rotula o lançamento como em desenvolvimento.

## O que você pode fazer com ele

A parte distintiva é a interface. O SkillNet compõe cada experiência de aprendizagem com [OpenUI](https://github.com/thesysdev/openui), um framework de UI generativa cuja OpenUI Lang é um formato compacto e orientado a streaming para marcação de interface emitida por modelos; uma biblioteca de componentes é convertida em instruções de prompt, e um renderizador desenha o resultado à medida que os tokens chegam. O SkillNet fixa os pacotes reais, `@openuidev/react-lang@0.2.9` e `@openuidev/lang-core@0.2.10`, em versões exatas, gera o prompt a partir do seu próprio catálogo de componentes de frontend numa etapa de build, e renderiza o dialeto devolvido sobre componentes que ele mesmo registra. O documento de adaptação mantém a camada reativa desligada: sem provedor de ferramentas, sem ações, sem atualizações de estado voltando ao modelo, de modo que as interfaces variam por estudante mas não conversam entre si. Os componentes de aprendizagem vêm de um subconjunto fixado do Didact, uma biblioteca de componentes React construída para instrução. Quando provedores estão configurados, ele também gera podcasts, infográficos, apresentações de slides e vídeos narrados, e uma API REST mais adaptadores opcionais A2A e MCP permitem que outras ferramentas o comandem.

## Para quem é

Equipes de [[adaptive-learning|aprendizagem adaptativa]] que querem inspecionar e hospedar toda a pilha em vez de chamar uma API; instrutores e designers de cursos que preferem enviar seus próprios materiais a começar de um modelo em branco; e desenvolvedores interessados em [[generative-ai|UI generativa]] como padrão de trabalho, já que este é um produto de aprendizagem lançado que renderiza interfaces geradas por modelo em vez de texto gerado por modelo. Também serve para onboarding organizacional, que o site lista ao lado de salas de aula e estudo individual.

## Observações e ressalvas

A auto-hospedagem é o modelo de acesso: o software é gratuito, mas a inferência do modelo é por sua conta, por meio de um provedor compatível com OpenAI ou de um modelo local. O OpenUI está numa API 0.2.x que os próprios integradores esperam que quebre, e é por isso que o SkillNet fixa versões exatas e mantém um teste de deriva. A camada reativa desligada é um limite real para [[personalized-learning|personalização]]: o sistema pode mudar qual interface um estudante vê, não permitir que ele aja por meio dela e devolva isso. O enquadramento do próprio site é que gerar boas experiências interativas ainda é caro e lento, e que os primeiros exemplos são demonstrações e não uma capacidade geral.

## Conexões com conceitos relacionados

- [[generative-ai|IA generativa]]
- [[adaptive-learning|Aprendizagem adaptativa]]
- [[personalized-learning|Aprendizagem personalizada]]
- [[open-source|Código aberto]]
