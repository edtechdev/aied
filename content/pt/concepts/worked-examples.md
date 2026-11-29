---
title: "Exemplos resolvidos"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
created: "2026-11-28T18:50:00-05:00"
updated: "2026-11-28T18:50:00-05:00"
translation_of: concepts/worked-examples
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Exemplos resolvidos** — problemas total ou parcialmente resolvidos que um estudante estuda antes de tentar problemas semelhantes sem auxílio. A alegação instrucional é que novatos gastam memória de trabalho traduzindo um enunciado em um caminho de solução, e um exemplo mostra esse caminho para que o esforço vá para entendê-lo, e não para procurá-lo. A alegação vale sobretudo para estudantes sem o [[prior-knowledge|conhecimento prévio]] relevante e sobretudo para habilidades, e não para fatos, e é por isso que exemplos resolvidos funcionam melhor como andaime agendado do que como mobília padrão da instrução.

## Perguntas para refletir

- Quando você mostra uma solução no quadro, o que os estudantes deveriam estar fazendo enquanto você a mostra? Se você não consegue nomear a atividade, o que eles estão aprendendo?
- Exemplos resolvidos ajudam novatos e podem prejudicar estudantes que já têm o conhecimento prévio. Como você saberia em qual grupo um dado estudante está antes de escolher?
- Um exemplo resolvido remove a busca que torna a [[problem-solving|resolução de problemas]] esforçada. Quando essa remoção ajuda, e quando ela retira a aprendizagem?
- Estudantes muitas vezes preferem o exemplo estático a uma versão interativa. O que essa preferência diz sobre para que eles o estão usando?
- Se um [[intelligent-tutoring|tutor de IA]] consegue gerar um exemplo sob demanda, o que impede que ele se torne a resposta padrão para toda dificuldade?

## Introdução

Exemplos resolvidos ficam na fronteira entre assistência e instrução. No relato clássico, uma solução é dividida em passos e o estudante estuda os passos, com o objetivo de induzir a regra que os liga. A alternativa é a prática não guiada, em que o estudante procura o método — produtiva para algumas tarefas e frustrante para outras.

A distinção importa mais no ensino apoiado por IA do que importava nos livros didáticos, porque um tutor pode produzir um exemplo para qualquer problema a qualquer momento. Essa disponibilidade transforma um andaime projetado em um andaime ambiente, e é na diferença entre os dois que os resultados de aprendizagem se decidem.

## Por que funcionam, e para quem

O mecanismo é sobre atenção. Quando um estudante não tem conhecimento prévio relevante, um enunciado mais uma página em branco consomem atenção na seleção de procedimentos, e sobra pouco para entender a estrutura. Um exemplo fornece a estrutura, de modo que a mesma atenção pode ir para por que cada passo se segue.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Os experimentos de Yusuf com apoio de GenAI]] mostram a fronteira com clareza. O apoio reduziu a carga estranha e elevou o desempenho sem apoio sobretudo entre estudantes de menor expertise, e a orientação detalhada os ajudou. Com estudantes de maior expertise, a mesma orientação intensa elevou a carga estranha e baixou as pontuações, porque a orientação havia se tornado material a ser processado, e não estrutura a ser emprestada. Esse é o efeito de reversão da expertise, e é a ressalva mais importante para quem se sentir tentado a padronizar exemplos em uma coorte.

[[naim-bypass-offload-scaffold-llm-learning-2026|Um estudo das vias de contorno, descarregamento e andaimento com LLMs]] localiza a mesma moderação no conhecimento prévio: o mesmo apoio que [[scaffolding|dá andaimes]] a um estudante contorna outro. [[llm-adaptive-programming-error-explanations-2026|O trabalho sobre explicações adaptativas de erros em programação]] torna a consequência de desenho explícita ao tratar a reversão da expertise como razão para adaptar a quantidade de orientação, em vez de escolher um nível de antemão.

## As ressalvas que decidem se um exemplo ajuda

**O tipo de conhecimento decide a proporção.** [[rachatasumrit-example-problem-ratio-2026|Um experimento que manipulou a mistura de exemplos e problemas]] encontrou que o ótimo depende do conteúdo: estudar exemplos apoiou a aprendizagem de habilidades generalizáveis, enquanto o teste de prática apoiou a aprendizagem literal de fatos, sem uma única proporção exemplo-para-problema que servisse a ambos. Um curso que fixa um único cronograma otimiza para um tipo de conhecimento e negligencia o outro.

**O formato de entrega compra [[usability-research|usabilidade]], não aprendizagem.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Uma comparação entre um exemplo resolvido estático, um exemplo resolvido roteirizado por IA e um exemplo inteligente conversacional]] encontrou todas as condições melhorando, sem diferença confiável entre elas na aprendizagem. Em um acompanhamento de quatro semanas, a condição estática se saiu melhor que a condição roteirizada, e os estudantes com livre escolha usaram de forma esmagadora o material estático. A versão conversacional pontuou mais alto em usabilidade. Um invólucro de IA tem, portanto, de se justificar por engajamento ou disponibilidade, e não por aprendizagem.

**Exemplos podem deslocar o esforço que produz entendimento.** Exemplos resolvidos pertencem à mesma família das [[desirable-difficulties|dificuldades desejáveis]], mas apontam para o outro lado: removem uma dificuldade deliberadamente. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|O trabalho sobre andaimes perceptuais em matemática]] mostra a tensão na prática, em que um apoio que torna um problema legível também pode torná-lo fácil demais para se pensar com ele. A questão não é se dar andaimes, mas qual processamento o andaime deixa para o estudante.

**O agendamento adaptativo supera uma dieta fixa.** [[adaptive-scaffolding-cognitive-engagement-its|Um estudo de tutoria inteligente que comparou políticas adaptativas]] encontrou ambas as políticas adaptativas superando a instrução não [[adaptive-learning|adaptativa]], e a política de [[reinforcement-learning|aprendizagem por reforço]] escolheu exemplos guiados para a maioria de suas atribuições e ainda assim superou uma sequência fixa. O [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] chega à mesma conclusão pelo lado da [[help-seeking|busca de ajuda]]: uma temporização adaptativa que dispara apenas em perguntas vagas evita virar o problema da reversão da expertise. O [[oatutor-open-source-adaptive-tutor-2023|OATutor]] mostra o mesmo princípio em um tutor [[open-source|código aberto]], em que a prática guiada por exemplos é sequenciada em vez de oferecida em toda parte.

**Um exemplo resolvido não substitui o feedback sobre a própria tentativa do estudante.** A literatura sobre exemplos trata da aquisição inicial. Quando o estudante já está produzindo trabalho, a questão muda para o que o [[feedback|feedback]] diz sobre a tentativa dele, e um exemplo de solução correta responde a outra pergunta.

## Usar exemplos com IA, sem andaimes em excesso

O risco prático em um curso apoiado por IA é que o exemplo se torne a primeira resposta para qualquer dificuldade. [[ai-particle-physics-education-redesign-2026|Um redesenho de curso de física de partículas]] incorporou exemplos em uma sequência de preparação de pré-requisitos, exemplos resolvidos, feedback e consolidação, que é o padrão que a evidência sustenta: exemplos colocados antes da prática, retirados à medida que a competência cresce.

Duas regras de desenho decorrem dos estudos acima. Primeiro, amarre o exemplo ao conhecimento que está sendo aprendido — exemplos para habilidades, prática e recuperação para fatos. Segundo, faça da retirada uma regra visível, e não uma decisão de julgamento caso a caso, para que um estudante que já não precisa do exemplo não continue a recebê-lo.

A regra mais difícil é sobre o momento. Um estudante que ainda não tentou não sabe o que procurar em um exemplo, e um que lutou de modo produtivo está pronto para ver a estrutura. Colocar o exemplo depois de uma tentativa — mesmo malsucedida — preserva a [[productive-failure|falha produtiva]] que o exemplo deve informar.

O acesso a um solucionador generativo é um problema de desenho diferente de apresentar um exemplo estático. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González e Dans Álvarez de Sotomayor (2026)]] propõem a *latência cognitiva produtiva*: o intervalo regulado em que uma operação formativamente valiosa ainda precisa ser realizada pelo estudante antes que o sistema a resolva. O paradoxo que nomeiam é a mesma assimetria que governa o uso de exemplos: estudantes com mais conhecimento conseguem avaliar melhor a assistência, então o acesso não regulado amplia a lacuna que deveria fechar. A regra deles é que o intervalo é projetado, e não deixado a um atraso fixo.

## Orientação prática

- **Coloque exemplos antes da prática, não no lugar dela.** Estude um caso resolvido, depois tente um semelhante sem auxílio e então compare. É na comparação que a aprendizagem se consolida.
- **Case o exemplo ao conhecimento prévio.** Estudantes com o repertório relevante ganham menos e podem perder terreno; deixe-os tentar primeiro e consultar o exemplo como referência.
- **Use exemplos para procedimentos, prática para fatos.** Uma única proporção exemplo-para-problema em um curso estará errada para metade do conteúdo.
- **Não espere que um exemplo entregue por IA ensine mais.** Ele pode ser mais usável e mais disponível; a evidência de aprendizagem não mostra que ele supere um exemplo estático bem feito.
- **Mantenha a luta antes da demonstração.** Um exemplo oferecido antes de qualquer tentativa remove a busca que torna a explicação seguinte significativa.

## Ideias equivocadas comuns

- **"Mais exemplos resolvidos significa mais apoio."** Além do ponto em que o estudante já tem a estrutura, um exemplo acrescenta material a processar em vez de estrutura a emprestar, e estudantes de maior expertise se saem pior com ele.
- **"Um exemplo conversacional deve ensinar mais do que um impresso."** Usabilidade e preferência se moveram na comparação; a aprendizagem não, e os estudantes escolheram a versão estática quando tiveram escolha.
- **"Exemplos resolvidos e luta produtiva são opostos, então escolha um."** Eles são sequenciados: a luta torna o exemplo legível, e o exemplo torna a próxima luta produtiva.
- **"Exemplos são um padrão seguro porque não podem prejudicar ninguém."** Podem, para estudantes que já têm o conhecimento, e podem substituir silenciosamente a [[retrieval-spacing-interleaving|prática de recuperação]] de que os fatos precisam.
