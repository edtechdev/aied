---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "Um aplicativo e conector de código aberto para ChatGPT, Claude e Grok que transforma uma aula descrita em uma atividade H5P executável — qualquer um dos 55 tipos de conteúdo — dentro da resposta do chat e devolve um arquivo .h5p para Moodle ou WordPress."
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
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**EmbedMy Lesson** coloca a criação em H5P dentro de um chat de IA. Descreva um quiz, um vídeo interativo ou um cenário ramificado e a resposta traz uma atividade funcional que roda ali mesmo, além de um arquivo `.h5p` para colocar no Moodle, no WordPress ou em qualquer outro site H5P. Funciona como conector para ChatGPT, Claude e Grok; o endereço para um chat que aceita conectores personalizados é `https://mcp.embed-my.org/mcp`.

## O que você pode fazer com ele

**Monte uma [[formative-assessment|verificação]] sem instalar o H5P.** Uma atividade H5P normalmente precisa de um site H5P para ser criada. Aqui a atividade é escrita pelo chat e montada no navegador, então um quiz de cinco perguntas, uma tarefa de arrastar palavras, um conjunto de cartões de diálogo ou um livro interativo chega na resposta sem nada para hospedar. O aplicativo conhece 55 tipos de conteúdo H5P, pede por eles pelo nome ou escolhe um a partir de uma descrição.

**Transforme seu próprio material em uma atividade.** O ponto de partida pode ser um tema, texto colado, um PDF ou um vídeo do YouTube ou Vimeo. No caso de vídeo, o chat não assiste ao clipe: você informa a duração e o que ele diz, e ele coloca perguntas em momentos que você depois confere reproduzindo a atividade inteira.

**Leve o resultado para outro lugar.** Cada cartão baixa um pacote `.h5p` padrão, então um artefato feito em um chat pode ser entregue pelo [[learning-design|design de curso]] da própria instituição e pelo LMS.

**Itere perguntando.** «Deixe a segunda pergunta mais fácil» produz um novo cartão com a atividade alterada, em vez de uma sessão no editor.

## Para quem é

Instrutores e designers instrucionais que querem interatividade no estilo H5P, mas não um servidor, a instalação de um plugin ou um editor H5P para aprender. Também serve a quem já usa [[generative-ai|IA generativa]] para material de aula e quer a saída em formato portátil, não em uma parede de texto. Um aplicativo de chat que aceite conectores é o único pré-requisito, e essa assinatura é o custo real.

## Observações e ressalvas

É gratuito, licenciado sob MIT e não exige conta; o site diz que os arquivos ficam no dispositivo e que o servidor não guarda nada, com detalhes na página de privacidade. A alegação de eficiência — de que cerca de 70% de uma atividade é escrita pela montagem no navegador, 1,730 tokens contra 5,680 para a mesma aula pedida de forma direta — é a medição do próprio projeto sobre a saída do [[llm|modelo]], útil como direção e não como referência. As perguntas geradas são do chat, então toda atividade precisa ser conferida antes de chegar aos estudantes. Os pacotes são montados com bibliotecas H5P atuais e exigem Moodle 4.5.11, 5.0.7, 5.1.4 ou posterior, ou o plugin H5P para WordPress 1.17 ou posterior. O site não é afiliado ao H5P Group.

## Conceitos conectados

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
