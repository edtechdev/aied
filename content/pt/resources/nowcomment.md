---
title: "NowComment"
created: "2026-11-12T20:20:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Uma plataforma de anotação gratuita baseada em conta, em que a discussão em tópicos se prende a frases específicas, regiões de imagens e marcas de tempo de vídeo, e onde “Parceiros de Pensamento com IA” baseados em OpenAI podem redigir uma resposta sobre um trecho selecionado para o estudante editar antes de publicar."
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/nowcomment
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

O NowComment transforma um texto, uma imagem ou um vídeo em uma superfície de discussão: os comentários são encadeados em tópicos contra a frase, o parágrafo, a região da imagem ou a marca de tempo exatos a que respondem, de modo que a conversa de uma turma fica ancorada na evidência em vez de derivar para um feed de comentários. O que o distingue de uma ferramenta de anotação simples é a camada de IA que o mantenedor construiu nessa mesma superfície — pode-se perguntar a um “Parceiro de Pensamento com IA” [baseado em OpenAI](https://nowcomment.com/) sobre um trecho que o leitor selecionou, e o resultado chega como rascunho editável, e não como resposta.

## O que você pode fazer com ele

Envie um documento, convide leitores, e qualquer trecho selecionado pode carregar várias conversas, exibidas em uma coluna lateral ou em linha. **Ask AI** em uma frase ou um parágrafo com duplo clique abre um seletor de parceiro: o leitor escolhe um *GPT Thinking Partner*, escreve uma pergunta, acrescenta uma nota opcional sobre o leitor e pode **Resubmit** repetidamente até a saída ser útil. A resposta é então editada no local antes de ser publicada, o que faz do estudante coautor do texto da IA em vez de seu repassador. Um diretório de parceiros avaliados convive com os criados por usuários, e os materiais de ajuda do site incluem guias de [[prompt-engineering|prompt]] que mantêm o assistente pedindo ao leitor que planeje uma revisão em vez de produzi-la. Um padrão complementar de *GPT Dialogue Notebook* reúne registros semanais escritos mais as leituras, imagens e vídeos a que se ligam, com a [[privacy|privacidade]] definida por documento, de modo que o diálogo com IA se acumula ao longo de um período em vez de reiniciar a cada sessão. As [[learning-analytics|análises]] integradas contam comentários e visitas por documento e exportam para CSV.

O ciclo de anotação é, ele mesmo, um desenho de [[collaborative-learning|aprendizagem colaborativa]] no sentido antigo: os leitores respondem à mesma evidência, e o tópico registra quem disse o quê sobre qual frase. Como as respostas podem ser de pares ou de IA, ele também funciona como superfície de [[peer-assessment|avaliação por pares]] de baixo risco, e os prompts dos parceiros podem mirar as qualidades do [[ai-feedback-quality|feedback de IA útil]] em vez de respostas.

## Para quem é

Professores que conduzem leitura cerrada, estudo de documentos ou análise de mídia na [[k-12|educação básica]] ou [[higher-ed|superior]], e desenvolvedores de corpo docente que querem estudantes negociando um texto com um assistente em público, e não em uma janela de chat privada. O mantenedor, Paul Allison, grava regularmente apresentações e exemplos de sala de aula no [seu canal do YouTube](https://youtube.com/@paulallison), incluindo uma série sobre parceiros de pensamento com IA em salas de escrita, que é a forma prática de ver o fluxo de trabalho do parceiro antes de comprometer uma turma.

## Observações e ressalvas

As contas são gratuitas, e os documentos podem ser públicos ou compartilhados com um grupo convidado. Os parceiros de IA rodam em [[llm|modelos de linguagem grandes]] da OpenAI, então os trechos e perguntas selecionados saem da hospedagem da própria plataforma e ficam sujeitos aos termos desse provedor — um distrito deveria ler o acordo de tratamento de dados antes de usá-lo com menores. A saída é limitada por um teto de tokens que o site diz ainda estar ampliando, o diretório de parceiros fica atrás de um login, e as superfícies de IA são uma parte do produto que muda rápido: trate qualquer capacidade descrita aqui como o estado do site em novembro de 2026, não como um conjunto de recursos consolidado.
