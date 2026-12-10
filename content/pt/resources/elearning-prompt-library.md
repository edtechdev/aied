---
title: "Biblioteca de prompts de eLearning e ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Os dois repositórios de design instrucional de Sunil Iyer: uma biblioteca de 22 prompts de IA prontos para copiar e colar, cada um marcado com a teoria de aprendizagem que aplica, e o ActionMap Prompt Studio, um construtor que roda apenas no navegador e transforma uma meta de desempenho e um SOP em um prompt JSON, renderizando a resposta do modelo em uma estrutura fixa e acessível."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**Biblioteca de prompts de eLearning** é um repositório do GitHub de Sunil Iyer que reúne [[prompt-engineering|prompts de IA]] escritos para designers instrucionais, desenvolvedores de eLearning e gerentes de projetos de L&D. Vinte e dois arquivos de prompt estão em sete pastas de categoria — [[learning-design|design instrucional]], desenvolvimento de conteúdo, Articulate Storyline e Rise, avaliação, gestão de projetos, QA e revisão, e mídia de IA. Cada arquivo é um bloco de copiar e colar com espaços reservados entre colchetes, e cada um indica a [[learning-theories|teoria de aprendizagem]] que aplica; um documento de referência complementar lista sessenta teorias em seis famílias. O argumento do autor é que prompts genéricos produzem conteúdo que parece instrucional sem estar fundamentado em como as pessoas aprendem, e que marcar cada prompt com uma teoria nomeada é o que torna o conjunto utilizável.

**ActionMap Prompt Studio** é o companheiro do mesmo autor que roda apenas no navegador, em [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Ele recebe uma meta de desempenho e um procedimento de origem, seleciona uma teoria principal e uma secundária do mesmo conjunto de sessenta teorias e monta um prompt mestre cuja saída é restrita a JSON. O prompt é copiado à mão para o Gemini, o Claude ou o [[generative-ai|ChatGPT]]; a resposta é colada de volta; e uma estrutura de curso fixa a renderiza em um único arquivo `.html` autossuficiente. Nada roda em um servidor, e nenhuma chave de API está envolvida.

## O que você pode fazer com ele

A biblioteca é organizada por tarefa de produção, e não por ferramenta. Seus prompts de design instrucional cobrem análise de lacunas em relação à [[bloom-taxonomy|taxonomia de Bloom]], uma auditoria de carga cognitiva, a transformação de anotações de especialistas em um plano de aula, a seleção de uma teoria, o planejamento de um módulo de nove eventos de Gagné, mapeamento de ações e uma auditoria de acessibilidade UDL. Os prompts de conteúdo constroem esqueletos de storyboard, roteiros de narração e uma revisão de motivação ARCS. Os prompts de Storyline e Rise tratam da lógica de gatilhos, da sequência de blocos do Rise e das especificações de interação HTML5; os prompts de avaliação cobrem cenários ramificados, bancos de questões e planejamento de avaliação de Kirkpatrick; e dois prompts de gestão de projetos e dois de QA completam o conjunto.

Os prompts são independentes de ferramenta — o README diz que rodam no Claude, no ChatGPT ou no Gemini — e o guia de contribuição pede a cada autor de três a cinco "Notas" curtas com dicas de iteração.

O estúdio transforma o mesmo conjunto de teorias em um caminho de produção com três etapas. Você insere a meta e o SOP; o motor de decisão escolhe as teorias e incorpora ao prompt as regras de verbos do Bloom revisado e um teto de legibilidade de 8º ano; você copia esse prompt para um modelo e cola o JSON de volta. A estrutura então fornece o layout, de modo que um modelo que escreve marcação ruim não consegue quebrar a página.

Seu repositório inclui duas exportações feitas a partir de um único documento de origem, um SOP de resposta a phishing: uma página de estudo passiva com cartões viráveis e avaliação Correto/Incorreto, e uma simulação mapeada em ações que abre com um e-mail falsificado de um executivo e relata as consequências em uma linha do tempo. Esse par é a demonstração mais clara da alegação do autor, e é a comparação do próprio autor, não um teste independente.

A saída é um único arquivo HTML, que o README diz servir para hospedagem na web, para incorporação no Rise 360 ou para empacotamento SCORM.

## Para quem é

Para designers instrucionais e desenvolvedores de tecnologia educacional que querem um ponto de partida marcado com teoria em vez de uma caixa de prompt vazia, e para equipes de L&D que constroem cursos no Articulate Rise ou no Storyline. Serve para quem já sabe qual teoria se encaixa em um projeto e quer o andaime do prompt. É um conjunto de produção profissional voltado à aprendizagem de adultos e no [[professional-training|local de trabalho]], não uma ferramenta de sala de aula para estudantes.

O estúdio serve para a mesma pessoa em um estágio posterior, quando o entregável é um cenário em vez de um documento. Ele pede um procedimento de origem, então é uma ferramenta de trabalho e conformidade antes de ser uma ferramenta de ensino.

## Observações e ressalvas

- **As contagens divergem.** O selo do README da biblioteca e sua tabela de categorias dizem ambos 23 prompts; o repositório guarda 22 arquivos Markdown de prompt, e sua própria tabela de índice para em 22.
- **A marcação de teoria é um mapeamento do próprio autor.** Nada valida que um prompt aplica a teoria que indica. "Baseado em evidências" e "pronto para produção" são alegações do autor, e cada resultado ainda precisa de verificação de conteúdo antes de entrar em um curso. A biblioteca de sessenta teorias do estúdio é o mesmo mapeamento não validado.
- **Acessibilidade é uma alegação, não uma auditoria.** A estrutura do estúdio é descrita como travada e em conformidade com WCAG 2.1 AA, e nenhuma verificação de terceiros é relatada. Trate-a como um ponto de partida melhor do que uma página escrita por modelo, não como um registro de conformidade.
- **A comparação da demonstração é do autor.** Duas exportações de um mesmo SOP mostram uma página passiva ao lado de uma simulação mapeada em ações; se a segunda ensina mais, isso não é medido.
- **O licenciamento difere entre os dois.** A biblioteca de prompts tem licença MIT, livre para copiar e adaptar com atribuição. O repositório do estúdio não declara licença, então seu código é legível, mas não licenciado para reutilização.
- **Muito recente e não avaliado.** A biblioteca tem um colaborador e duas estrelas e foi criada em 15 de novembro de 2026; o estúdio foi criado em 26 de novembro de 2026 com oito commits e duas estrelas. Nenhum release foi publicado para nenhum dos dois. As contagens de adoção foram lidas em 28 de novembro de 2026.
- **Dependente do modelo.** A qualidade da saída do estúdio depende do JSON que um modelo devolve; uma resposta malformada e uma escolha de teoria inadequada chegam à estrutura sem alteração.
