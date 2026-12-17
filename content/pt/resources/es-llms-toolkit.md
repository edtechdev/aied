---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "O kit de reprodutibilidade, licenciado sob MIT, para a arquitetura de tutoria ES-LLMs: regras pedagógicas, um benchmark de segurança com 24 cenários, um simulador de estudantes sintéticos, rubricas de avaliação e um juiz multi-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

**ES-LLMs Research Toolkit** é o repositório oficial de reprodutibilidade da arquitetura de [[intelligent-tutoring|tutoria inteligente]] descrita em [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], que separa as decisões [[pedagogy|pedagógicas]] da redação de uma resposta. O código é licenciado sob MIT e organizado como um kit de pesquisa, e não como um tutor implantável: ele contém o orquestrador baseado em regras e agentes especializados, um benchmark de [[pedagogical-safety|segurança pedagógica]] com 24 cenários, um [[simulation|simulador]] Monte Carlo com quatro arquétipos de estudantes sintéticos, um juiz multi-LLM com rubrica de sete dimensões e os materiais de avaliação humana usados no artigo.

## O que você pode fazer com ele

A pasta `benchmark` guarda o conjunto de segurança de 24 cenários, incluindo casos de abuso de dicas e de distração fora do tema, em JSON. O `simulator` executa grandes lotes de sessões de estudantes sintéticos a partir de parâmetros de BKT. O `evaluator` contém os prompts do juiz e um script para pontuar logs de diálogo com seis modelos de fronteira, enquanto `metrics` calcula a eficiência das dicas e a adesão a restrições. A pasta `evaluation` traz a rubrica humana, e a pasta `examples` inclui pontuações anonimizadas de especialistas e a saída da simulação. Um notebook Colab demonstra o pipeline, e um sandbox público é vinculado a partir do repositório.

## Para quem é

Pesquisadores que querem reproduzir ou contestar as comparações do artigo, e desenvolvedores que constroem um tutor [[llm|LLM]] com muitas restrições e querem um exemplo resolvido de orquestrador determinístico com uma única etapa de renderização. Designers instrucionais podem ler as regras e [[rubrics|rubricas]] para ver como é uma política de tutoria [[agentic-ai|multiagente]] auditável, mas o repositório não é um aplicativo pronto para um curso.

## Observações e ressalvas

O kit é um protótipo de pesquisa, não uma integração com LMS nem um serviço de tutoria hospedado. Executá-lo exige Python e, para o juiz LLM e o renderizador, chaves de API de provedores; a licença MIT cobre o código, não o uso dos modelos. O sandbox e os dados de avaliação são o lançamento dos próprios autores, e o repositório não tinha releases marcadas e tinha duas estrelas na verificação de 27 de novembro de 2026, então trate-o como um pacote inicial de reprodutibilidade, e não como um produto mantido. O benchmark e as rubricas codificam as regras pedagógicas deste artigo; usá-los para julgar um tutor diferente assume que essas regras são o padrão correto, que é exatamente a questão que uma avaliação separada deveria testar.

## Conceitos conectados

[[intelligent-tutoring|Tutoria inteligente]], [[llm|grandes modelos de linguagem]], [[agentic-ai|IA agêntica]], [[knowledge-tracing|rastreamento de conhecimento]], [[assessment|avaliação]], [[explainable-ai|IA explicável]]
