---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Modelos de fundação abertos para K–12 em 4B, 9B e 27B, lançados com a mistura de instruções, o pipeline de dados, a configuração de ajuste fino e um kit de avaliação."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**OmniEdu** é o lado publicado de [[omniedu-open-educational-foundation-models-2026|o artigo do OmniEdu]]: três modelos de K–12 em 4B, 9B e 27B sobre backbones Qwen, publicados junto com a mistura de instruções de 69.999 exemplos, o pipeline de seis estágios que a produziu, a configuração de ajuste fino e um kit de ferramentas de avaliação. O artigo relata o que os modelos pontuam; o repositório é o que permite a um laboratório ou a um distrito hospedá-los e retreiná-los.

## O que você pode fazer com ele

Execute qualquer das três escalas você mesmo. Os pesos BF16 somam 8,46, 17,53 e 50,96 GiB como safetensors, e as builds FP8 reduzem o download em 37–44% (5,14, 11,09 e 28,30 GiB), com um lançamento Pro de novembro de 2026 acrescentando builds GGUF para inferência local. O repositório traz uma receita vLLM para um endpoint compatível com OpenAI em um contexto de 32.768 tokens com o raciocínio desativado, já que o treinamento usou um template sem raciocínio. Um pacote Python `omniedu` encapsula chat, entrada de imagens, instruções de ensino específicas por tarefa, execuções em lote de JSONL e uma suíte de avaliação que abrange doze benchmarks educacionais e gerais, com pontuação para respostas abertas. A mistura de instruções é carregada do Hugging Face como `core_v6_full_system_prompted`, e `data_preparation/` mais `training/` guardam o pipeline e a configuração do LLaMA-Factory por trás da execução de [[llm-training-and-fine-tuning|ajuste fino]] de parâmetros completos.

## Para quem é

Instrutores e pesquisadores que querem uma linha de base de K–12 reproduzível que possam inspecionar, em vez de uma chamada de API; desenvolvedores que constroem uma camada de [[intelligent-tutoring|tutoria inteligente]] ou de [[scaffolding|andaimento]] sobre pesos que eles mesmos hospedam; e grupos que estudam o desenho da supervisão, já que cada exemplo da mistura é rotulado por capacidade e não por disciplina ou fonte.

## Observações e ressalvas

O código é Apache-2.0; os pesos e todos os conjuntos de dados e benchmarks de terceiros mantêm suas próprias licenças, então a implantação comercial precisa da sua própria revisão. Um download FP8 menor não garante menor memória de serviço — o Transformers pode descomprimir os pesos FP8 em blocos no carregamento, e é por isso que o repositório indica o vLLM para esse formato, e a torre de visão permanece sem quantização. Os autores afirmam que as pontuações de [[benchmark|ponto de referência]] não estabelecem [[learning-gains|ganhos de aprendizagem]] em sala de aula e que as saídas precisam de revisão de educadores antes de um uso consequente. Os resultados dos próprios autores são desiguais: um modelo proprietário ainda lidera a taxa de vitória em andaimes, e o diagnóstico do estado de conhecimento chega no máximo a cerca de 54%.
