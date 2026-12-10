---
title: "Knowledge Spaces"
type: resource
summary: "Um conjunto gratuito, licenciado sob MIT, de dez Claude Code Agent Skills que transforma materiais de curso em um grafo da Teoria dos Espaços de Conhecimento, avaliações adaptativas e planos de ensino personalizados."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

**Knowledge Spaces** é um conjunto de dez Claude Code Agent Skills do Vanderbilt Data Science Institute que implementa um pipeline completo da Teoria dos Espaços de Conhecimento sobre os materiais do próprio curso. Passe a ele um plano de ensino, um livro-texto ou um documento de padrões e as skills extraem itens atômicos de conhecimento, propõem relações de pré-requisito, constroem os estados de conhecimento viáveis e então usam essa estrutura para avaliação adaptativa e planejamento de ensino. A saída é um [[knowledge-graph|grafo de conhecimento]] em JSON.

## O que você pode fazer com ele

Quatro fases organizam as skills. A análise de domínio extrai itens e decompõe objetivos de aprendizagem; a construção da estrutura monta a relação de pré-requisito e enumera estados viáveis, franjas e caminhos de aprendizagem; a aplicação cobre avaliação adaptativa com BLIM ou PoLIM, geração personalizada de materiais e planejamento de aulas just-in-time; a manutenção atualiza a estrutura quando o [[curriculum-design|currículo]] muda. Uma skill de validação verifica propriedades matemáticas e educacionais antes que a estrutura seja usada. O projeto fundamenta o pipeline na Teoria dos Espaços de Conhecimento, na KST baseada em competências, na Análise Formal de Conceitos e no Desenho Centrado em Evidências, com uma bibliografia de mais de 60 referências.

## Para quem é

Docentes que querem ver a estrutura de pré-requisitos por trás de um curso, [[learning-design|designers instrucionais]] construindo caminhos [[adaptive-learning|adaptativos]] e desenvolvedores que precisam de um modelo fundamentado em vez de marcação ad hoc. Pesquisadores podem usar o pipeline para gerar estruturas para estudo, mas devem tratar os grafos resultantes como hipóteses, e não como modelos de domínio validados.

## Observações e ressalvas

O repositório é licenciado sob MIT e livre para clonar, mas não é uma ferramenta autônoma: exige a CLI do Claude Code e Python 3.9 ou superior, e usar as skills consome o uso de modelos da Anthropic, então o software é gratuito, mas a inferência não. O Claude atua como especialista de domínio ao propor pré-requisitos, e a skill de validação verifica propriedades matemáticas e educacionais internas, não se essas relações estão corretas para um currículo específico; um docente ainda precisa revisar o grafo. O projeto é jovem — três commits, nenhuma release e 35 estrelas e 5 forks na verificação de 27 de novembro de 2026 — e suas próprias notas de contribuição listam a validação empírica com dados reais de estudantes e a integração com LMS como trabalho ainda por fazer.

## Conceitos conectados

[[adaptive-learning|Aprendizagem adaptativa]], [[knowledge-graph|grafo de conhecimento]], [[assessment|avaliação]], [[personalized-learning|aprendizagem personalizada]], [[learning-analytics|analítica de aprendizagem]], [[curriculum-design|desenho curricular]], [[intelligent-tutoring|tutoria inteligente]]
