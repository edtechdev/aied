---
title: Teoria da carga cognitiva
created: "2026-12-11T11:40:00-05:00"
updated: "2026-12-13T21:12:50-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
translation_of: concepts/cognitive-load-theory
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Teoria da carga cognitiva** — uma explicação da instrução construída sobre uma única restrição: a memória de trabalho retém apenas alguns elementos novos por vez, enquanto a memória de longo prazo guarda esquemas que permitem ao especialista tratar muitos elementos como um só. Uma instrução que sobrecarrega a memória de trabalho impede a construção de esquemas que ela mesma tenta provocar. A teoria importa na educação com IA porque separa duas coisas que uma ferramenta pode fazer ao mesmo tempo: retirar o trabalho que estava no caminho e retirar o trabalho que era o objetivo.

> **Uma ressalva sobre a base de evidências.** A teoria da carga cognitiva tem sido criticada por razões conceituais e metodológicas. Seus três tipos de carga não podem ser distinguidos antes da instrução, o que permite explicar qualquer resultado depois do fato, e suas premissas de aditividade e de medição não têm sustentação. A maioria dos estudos mede a carga com uma única autoavaliação. As tarefas de laboratório que sustentam a teoria são breves, e vários de seus achados diminuem ou se invertem em salas de aula ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Perguntas para refletir

- Quando uma ferramenta reduz a dificuldade de uma tarefa, que parte da dificuldade ela retirou — a parte que estava no caminho ou a parte que era a aprendizagem?
- Um exemplo trabalhado ajuda o novato e pode prejudicar o especialista. O que no seu curso lhe diz qual dos dois é um determinado estudante, naquele momento, para aquela tarefa?
- O feedback de IA pode aumentar o esforço sobre o material em vez de reduzi-lo. Sua avaliação notaria a diferença, ou apenas a nota de satisfação?
- Se a carga é sustentada conjuntamente por uma pessoa e uma ferramenta, o que significa uma pontuação individual de memória de trabalho?
- Quais das medidas de carga nas pesquisas da sua instituição sobreviveriam à pergunta "carga de quê, para quem"?

## Introdução

A explicação de Sweller, desenvolvida a partir da década de 1980, trata a aprendizagem como a construção de esquemas na [[cognitive-psychology|memória de longo prazo]] sob um gargalo estreito. A memória de trabalho consegue processar um punhado de elementos que interagem entre si, e não mais, mas um esquema conta como um único elemento depois que existe. Tudo o que a teoria prevê sobre a instrução decorre dessa assimetria: o que é esmagador para um novato é um único passo para um especialista, e um desenho que ignora a diferença pode ser difícil e fácil demais na mesma sala.

Na educação com IA, a teoria cumpre dois papéis. Explica por que a assistência pode ser genuinamente útil — uma ferramenta pode sustentar as partes de um problema que quem aprende ainda não consegue sustentar, liberando atenção para a relação que está sendo ensinada. Também explica por que a assistência pode ser inerte ou prejudicial: se a ferramenta executa o processamento que teria construído o esquema, quem aprende termina com um produto e sem estrutura. A distinção não é retórica. Dois estudos recentes mediram as duas cargas separadamente no mesmo desenho e encontraram a ferramenta aliviando uma enquanto mudava a outra na direção oposta. Também não é a mesma alegação que o [[cognitive-offloading|descarregamento]], que descreve o que quem aprende entrega a uma ferramenta, nem que a [[cognitive-surrender|rendição]], que pergunta se quem aprende mantém o julgamento.

## A arquitetura que a teoria pressupõe

Três compromissos fazem a maior parte do trabalho. A memória de trabalho é limitada pelo número de elementos novos e interagentes que consegue reter, não pela quantidade de tempo despendida. A memória de longo prazo é efetivamente ilimitada e guarda esquemas que agrupam esses elementos. A expertise é, portanto, uma mudança no que conta como elemento, o que torna as prescrições instrucionais condicionais ao [[prior-knowledge|conhecimento prévio]] em vez de absolutas.

A grandeza central da teoria é a *interatividade de elementos*: quantas partes de uma tarefa precisam ser sustentadas juntas para que ela seja compreendida. Uma lista de vocabulário tem baixa interatividade porque os itens podem ser aprendidos um de cada vez. Uma equação tem alta interatividade porque seus termos só fazem sentido em conjunto. A dificuldade que vem da interatividade não pode ser removida sem remover o conteúdo, e é por isso que a teoria a distingue da dificuldade que vem da apresentação.

É nessa distinção que se encontram os [[worked-examples|exemplos trabalhados]], os [[scaffolding|andaimes]], as [[desirable-difficulties|dificuldades desejáveis]] e a [[retrieval-spacing-interleaving|prática de recuperação]]. Cada um é uma resposta diferente à mesma pergunta: qual processamento o [[learning-design|desenho]] deve fazer, e qual deve ficar com quem aprende?

## Três cargas, e uma revisão

A taxonomia familiar separa a carga intrínseca, definida pela interatividade de elementos em relação a quem aprende; a carga extrínseca, imposta por como o material é apresentado e manipulado; e a carga pertinente, o esforço de construir e automatizar esquemas. A regra de desenho decorre daí: reduzir a extrínseca, administrar a intrínseca, proteger a pertinente.

Essa taxonomia foi revista. Uma reformulação de 2019, assinada por Sweller e colegas, abandonou a carga pertinente como fonte independente e passou a tratá-la como os recursos de memória de trabalho que quem aprende aloca ao processamento intrínseco. Muitos artigos empíricos, incluindo os dois apresentados abaixo, ainda relatam três medidas separadas, e a diferença importa na leitura deles: uma alta na "carga pertinente" pode significar que quem aprende está trabalhando mais sobre o material, e não que surgiu um terceiro tipo de carga.

A previsão mais afiada da teoria é o efeito de reversão por expertise: uma orientação que ajuda o novato pode impedir o progresso de quem já tem o esquema, porque a orientação agora é redundante e precisa ser processada de qualquer modo. É uma previsão sobre a instrução, não sobre quem aprende, e é testável com uma ferramenta no circuito.

## O que a IA generativa faz com cada carga

[[wu-genai-use-patterns-knowledge-organization-2026|Wu e colegas (2026)]] perguntaram a 1.157 estudantes universitários chineses sobre uma tarefa recente de um curso e dividiram a divisão do trabalho de duas maneiras. O uso substitutivo entregava à ferramenta a análise central, o raciocínio ou a geração de conteúdo; o uso aumentativo aproveitava explicações, dicas e feedback enquanto o estudante continuava a tarefa. Ambos reduziram a sobrecarga percebida (β = −0,159 e −0,252) e a carga extrínseca (β = −0,223 e −0,227). A partir daí, divergiram nitidamente.

A substituição previu *menos* esforço gasto em compreender e integrar o material (β = −0,228); o aumento previu mais (β = 0,303). Esse esforço foi o preditor mais forte de quão organizado os estudantes consideraram seu conhecimento depois (β = 0,533, com 38,9% da variância explicada), e as rotas mediadas seguiram a mesma divisão: −0,121 via investimento para a substituição, contra 0,162 para o aumento. Aliviar a carga e fazer o trabalho cognitivo são dois desfechos, e uma ferramenta pode entregar o primeiro retirando o segundo.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger e Liening (2026)]] separaram acesso de uso em uma simulação de negócios de cinco semanas com 234 estudantes e 1.147 observações semanais. A mera oferta de feedback de IA conversacional não moveu a carga extrínseca (β = 0,071, p = 0,481) nem a carga pertinente (β = 0,019, p = 0,807). Estudantes que a usaram regularmente relataram carga pertinente mais alta do que os não usuários (β = −0,468, p < 0,001) e do que os controles (β = −0,253, p = 0,028), enquanto a carga extrínseca nunca foi reduzida pelo acesso nem pelo uso.

O padrão dentro desse estudo é o teoricamente interessante. A carga intrínseca impulsionou a extrínseca (β = 0,647), a [[metacognition|autorregulação metacognitiva]] impulsionou a pertinente (β = 0,363), e a carga extrínseca se associou negativamente à pertinente (β = −0,178), que é o que a teoria especifica. As duas cargas também caíram ao longo das cinco semanas (extrínseca β = −0,388), um efeito de novidade visível em uma medida cognitiva e não em uma medida de engajamento.

## Quando a ajuda se torna a carga

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf e colegas (2026)]] realizaram quatro experimentos de oito semanas com estudantes do 3º ano de [[cs-education|ciência da computação]] na Arábia Saudita (88, 158, 172 e 165 estudantes), medindo a carga semanalmente e testando o desempenho depois da retirada do apoio. O segundo experimento produziu o cruzamento que a teoria prevê: a orientação detalhada reduziu a carga extrínseca e elevou as pontuações sem apoio dos aprendizes com menor expertise, mas elevou a carga extrínseca e reduziu as pontuações dos aprendizes com maior expertise.

Os outros experimentos delimitam o efeito. Tarefas mais difíceis elevaram a carga intrínseca e prejudicaram novatos cerca de duas vezes mais, sem por si sós inverter o valor do apoio. O acesso personalizado à conta ajudou os aprendizes mais fracos e não prejudicou os mais fortes. O benefício decrescente à medida que a expertise cresce não é o mesmo que reversão, e apenas a condição com orientação chegou ao segundo caso.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn e colegas (2026)]] testaram a questão da entrega diretamente. Oitenta e seis graduandos em nove grupos de recitação resolveram um problema da lei de Gauss com um exemplo trabalhado inteligente entregue por chatbot, um exemplo trabalhado estático equivalente ou um roteiro de aula expositiva. Os três melhoraram e as condições não se separaram. Quatro semanas depois, em uma amostra reduzida e autosselecionada, o exemplo estático superou o roteiro e as duas condições de exemplo trabalhado ainda não diferiram. Na lição de casa de escolha livre, 62–71% dos estudantes usaram apenas o exemplo estático e no máximo 8% usaram apenas o chatbot.

Um quase-experimento com 86 estudantes do último ano do [[secondary-education|ensino médio]] em Gana se encaixa no mesmo padrão: um andaime generativo construído para provocar e questionar, em vez de resolver, elevou as pontuações de demonstração de geometria em relação a um controle, e o ganho se manteve após o ajuste pela linha de base ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). A [[visualization|visualização]] sozinha não construiu habilidade de demonstração, de modo que o andaime forneceu orientação e não exibição.

Desenhar para a carga não exige, em outras palavras, o mecanismo de entrega mais novo. O exemplo trabalhado estático já implementa a prescrição da teoria, e a versão conversacional não acrescentou aprendizagem mensurável.

## Desenhando para a carga com IA

O caso positivo mais claro é uma ferramenta construída para provocar em vez de resolver. Em um estudo quase-experimental com 86 estudantes ganeses do ensino médio, um andaime de IA generativa que gerava representações e fazia perguntas de justificação elevou as pontuações de raciocínio e demonstração geométrica de 12,37 para 21,74, contra um ganho de controle muito menor, e a vantagem se manteve sob ANCOVA. A ferramenta carregou a carga representacional enquanto deixou o argumento para o estudante.

A regra de desenho que decorre disso é estreita e testável. Remova a carga extrínseca — instruções pouco claras, atenção dividida, explicação redundante, a busca por um arquivo perdido. Proteja o processamento que constrói o esquema, mesmo quando uma ferramenta pudesse fazê-lo mais rápido. Calibre pela expertise, porque a mesma orientação é andaime para um estudante e imposto para outro.

A explicação de [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] sobre ambientes de IA em ritmo próprio acrescenta a versão regulatória do mesmo ponto: os aprendizes que têm dificuldade em formatos de ritmo próprio diferem no [[self-regulated-learning|planejamento e no monitoramento]], e não apenas na motivação, de modo que o andaime precisa mirar a regulação em vez da entrega de conteúdo.

## Onde a teoria é contestada

**Medição.** A carga é habitualmente autorrelatada, e as três categorias são difíceis de separar na prática. Os autores de Yusuf defendem medi-las separadamente justamente porque elas se comportaram de modo diferente: a carga extrínseca acompanhava se o apoio havia se tornado redundante, enquanto a intrínseca acompanhava as demandas da tarefa. Uma única nota de "dificuldade" teria confundido as duas.

**Status do construto.** O rebaixamento da carga pertinente em 2019 removeu uma das três categorias principais da arquitetura da teoria. Estudos que ainda a relatam não estão necessariamente errados, mas o leitor deve verificar qual versão da teoria um artigo usa antes de comparar coeficientes.

**Falseabilidade.** Explicações de carga costumam ser oferecidas depois do resultado: diz-se que uma tarefa que funcionou administrou a carga e que uma que falhou a sobrecarregou. A teoria é testável quando faz uma previsão direcional antecipada, como faz a reversão por expertise, e é mais fraca quando serve para redescrever um desfecho.

**Unidade de análise.** A [[distributed-cognition|cognição distribuída]] e a [[sidorkin-extended-executive-cognition-2025|cognição executiva estendida de Sidorkin (2025)]] argumentam que, em trabalho rico em ferramentas, a carga é sustentada conjuntamente por pessoa e sistema. A teoria da carga cognitiva modela uma memória de trabalho; um aprendiz mais um agente não é uma memória de trabalho, e a teoria não tem um relato assentado sobre o par.

**Tempo.** [[critical-thinking-paradox-genai-learning-2026|Lin e Al-Hada (2026)]] nomeiam a *dívida cognitiva*: uma possível redução cumulativa do desempenho sem ajuda que sobrevive ao episódio assistido. Medidas de carga de sessão única não conseguem vê-la, e o construto é o principal motivo para tratar uma sessão confortável como evidência fraca de aprendizagem.

**Um ensaio randomizado encontra a redução de carga quando a ajuda é opcional e ancorada no texto atribuído.** [[cognitive-load-genai-reading-rct-2027|Veng e Rutherford (2026)]] deram a 92 aprendizes de inglês acesso opcional a um chatbot enquanto liam textos de estatística, contra um controle ativo que respondia às mesmas pesquisas pop-up de carga e um grupo de prática usual. A compreensão subiu acima dos dois, e apenas a via da carga extrínseca carregou um efeito indireto significativo: a carga extrínseca caiu, a pertinente subiu e a intrínseca não se moveu. O desenho é a diferença: o acesso era opcional e ancorado ao texto atribuído, de modo que a ajuda chegou onde a leitura travava, em vez de substituir a própria leitura.
## Implicações para a prática

- **Escreva o orçamento de carga antes de escolher a ferramenta.** Nomeie qual processamento a tarefa deve construir e então decida o que a ferramenta pode fazer. Se a tarefa é construir um argumento, uma ferramenta que produz um retirou a tarefa.
- **Reduza primeiro a carga extrínseca e verifique se ela caiu.** Os dois estudos que a mediram constataram que a ferramenta não reduziu a carga extrínseca sozinha. Acesso não é tratamento: o efeito apareceu apenas para os estudantes que usaram o feedback regularmente.
- **Calibre a orientação pela expertise e espere um cruzamento.** A orientação intensa ajudou os novatos e elevou a carga extrínseca dos estudantes mais conhecedores no mesmo experimento. Uma configuração padrão única estará errada para um desses grupos.
- **Prefira a entrega mais simples que implementa o desenho.** Um exemplo trabalhado estático igualou um exemplo entregue por chatbot, e os estudantes o escolheram quando tiveram escolha.
- **Meça o desempenho sem ajuda, não o conforto da sessão.** A carga que importa é a que persiste quando o apoio é retirado.
- **Não trate a dificuldade menor como sucesso.** O uso substitutivo reduziu as duas medidas de carga e previu menos investimento; o uso aumentativo as reduziu e previu mais.

## Ideias equivocadas comuns

- **"A teoria da carga cognitiva diz para facilitar a aprendizagem."** Ela diz para remover a carga que não serve a nenhum propósito de aprendizagem e proteger a carga que serve. As [[desirable-difficulties|dificuldades desejáveis]] são a violação deliberada da versão fácil, e a teoria as sustenta.
- **"Se a IA reduz a carga, ela melhora a aprendizagem."** O uso substitutivo reduziu a sobrecarga e a carga extrínseca e previu menos esforço sobre o material, o que por sua vez previu conhecimento menos organizado.
- **"Mais orientação é sempre mais seguro."** A orientação que é redundante para um especialista se torna nova carga, que é o cruzamento que Yusuf e colegas observaram com um tutor de IA generativa.
- **"A carga pode ser lida em uma pesquisa de satisfação."** As duas coisas são separáveis: no estudo de simulação, as cargas caíram ao longo de cinco semanas enquanto a história de engajamento da intervenção não mudou, e o acesso sozinho não moveu nenhuma medida de carga.
- **"A teoria da carga cognitiva trata da memória de trabalho individual, então não consegue descrever o uso de IA."** Ela descreve bem a metade individual; o par é um problema teórico aberto, que é sobre o que discutem as abordagens da cognição distribuída e estendida.
