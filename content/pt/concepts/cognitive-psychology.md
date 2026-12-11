---
title: Psicologia cognitiva
created: "2026-08-27T10:52:12-04:00"
updated: "2026-12-10T18:45:34-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Psicologia cognitiva / cognitivismo** — a família de teorias que explica a aprendizagem por meio de processos mentais internos — atenção, percepção, memória, raciocínio e metacognição — e não apenas pelo comportamento observável. Na [[ai-education|IA na educação]], os pressupostos cognitivistas sustentam as contribuições mais distintivas do campo: os sistemas de [[intelligent-tutoring|tutoria inteligente]] que modelam o conhecimento de quem aprende, o [[knowledge-tracing|rastreamento de conhecimento]] e o [[cognitive-diagnosis|diagnóstico cognitivo]] que rastreiam o que um estudante sabe, os desenhos de [[feedback|retroalimentação]] fundamentados no diagnóstico de erros, e toda a família de [[student-modeling|modelagem do estudante e instrução adaptativa]]. O cognitivismo é o meio-termo entre o [[behaviorism|behaviorismo]] (a aprendizagem como mudança comportamental) e o [[constructivist|construtivismo]] (a aprendizagem como construção ativa de significado), e é a lente teórica mais estreitamente ligada à metáfora computacional da mente que animou a AIED inicial.

## Perguntas para refletir

- Quando você pensa em "aprendizagem", imagina uma mudança no que alguém faz, ou uma mudança no que ele sabe e consegue recuperar? Como essa distinção poderia mudar a forma como você julga se uma ferramenta de tutoria por IA realmente funciona?
- A tutoria por IA é construída sobre uma "metáfora computacional" — tratar a mente como um sistema de processamento de informação com limites de memória. Onde essa metáfora parece poderosa, e onde ela pode deixar passar algo importante sobre como os humanos aprendem?
- Uma ferramenta de IA torna uma tarefa sem esforço: ela explica o próximo passo, reduz o atrito, e quem aprende tem um desempenho excelente enquanto a usa. Isso conta como um [[teacher-role|ensino]] bem-sucedido? Como você saberia se quem aprende agora consegue fazer isso sem a ferramenta?
- A Teoria da Carga Cognitiva distingue carga intrínseca, extrínseca e pertinente. Se você fosse desenhar um assistente de IA, que tipo de carga tentaria deliberadamente reduzir, e de qual tomaria cuidado para NÃO remover?
- Se quem aprende sabe que pode descarregar memória e raciocínio em uma IA, quando isso é uma estratégia inteligente e quando é um atalho que silenciosamente impede a aprendizagem? O que determina a diferença?
- O cognitivismo pressupõe que o conhecimento pode ser decomposto em componentes e rastreado ao longo do tempo. O que pode se perder quando reduzimos a compreensão de um estudante a um conjunto de componentes de conhecimento rastreáveis?

## Introdução

A psicologia cognitiva é a tradição da teoria da aprendizagem que trata a aprendizagem como uma mudança nas representações mentais internas — conceitos, esquemas e procedimentos mantidos na memória — e não como uma mudança no comportamento observável. Seu vocabulário de processamento de informação (atenção, codificação, recuperação, memória de trabalho limitada) forneceu tanto a linguagem diagnóstica para a dificuldade de aprendizagem quanto a arquitetura por trás da [[intelligent-tutoring|tutoria inteligente]] e do [[knowledge-tracing|rastreamento de conhecimento]]: sistemas que inferem o estado interno de quem aprende e se adaptam a ele. Ela permanece como o referencial para a [[metacognition|metacognição]], as [[desirable-difficulties|dificuldades desejáveis]] e a [[self-regulated-learning|aprendizagem autorregulada]] ao longo desta base de conhecimento.

[[seeing-cognitive-representations-eeg-reconstruction|Su et al. (2026)]] reconstruíram imagens a partir do EEG de quem aprende durante vídeos de ciências e constataram que a fidelidade da representação acompanhava o desempenho no teste (coeficiente de regressão 0,8481, R² = 0,79) — evidência direta de que uma medida da representação interna pode indexar a codificação

## Ideias centrais

- **A aprendizagem é uma mudança nas representações mentais internas.** O cognitivismo sustenta que a aprendizagem envolve a aquisição, o armazenamento e a reorganização do conhecimento na memória — conceitos, esquemas e procedimentos — e não apenas uma mudança na resposta observável. O que alguém *sabe e consegue recuperar* importa, não apenas o que faz.
- **A metáfora do processamento de informação (computacional).** A mente é tratada como um sistema de processamento de informação com capacidades e gargalos — a [[item-response-theory|mensuração]] da habilidade latente, os limites da memória de trabalho, a codificação e a recuperação —, que é exatamente o modelo que tornou a tutoria por IA (um programa de computador que modela a cognição de quem aprende e se adapta a ela) um encaixe natural.
- **Atenção e memória são limitadas.** A memória de trabalho tem capacidade limitada; a aprendizagem durável exige codificação na memória de longo prazo por meio de repetição, elaboração e [[retrieval-spacing-interleaving|prática de recuperação]]. Isso conecta o cognitivismo à [[research-methods-aied|pesquisa]] sobre [[cognitive-offloading|descarregamento cognitivo]] (delegar memória/processamento a ferramentas externas) e à "lacuna entre desempenho e aprendizagem" quando a IA contorna a recuperação e a prática.
- **A metacognição regula a cognição.** A [[metacognition|metacognição]] — monitorar e controlar o próprio pensamento — é um construto distintivamente cognitivista, e explica por que a calibração de quem aprende sobre quando confiar na IA importa para a aprendizagem (veja [[cognitive-offloading|descarregamento cognitivo]] e [[self-regulated-learning|aprendizagem autorregulada]]).
- **O conhecimento é decomponível e rastreável.** A AIED cognitivista pressupõe que o conhecimento de quem aprende pode ser representado como componentes e rastreado ao longo do tempo — a base do [[knowledge-tracing|rastreamento de conhecimento]], do [[cognitive-diagnosis|diagnóstico cognitivo]] e da [[item-response-theory|teoria de resposta ao item]]. A rastreabilidade também é uma regra de pontuação. Quatro regras de atualização do [[knowledge-tracing|rastreamento de conhecimento]] rodam sobre as mesmas sequências de eventos do ASSISTments: creditar qualquer conclusão assistida declarou 93,9% dos pares estudante-habilidade como dominados, contra 72,8% quando as linhas assistidas eram lidas como primeiras tentativas falhas. Os pares que a regra leniente declarou cedo chegaram a 0,709 de acurácia sem assistência, contra 0,857 onde as regras concordaram ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). O modelo rastreia apenas o que a regra de evidência deixa contar.

## O cognitivismo e a IA na educação

### A linhagem cognitivista da AIED

O cognitivismo é, sem exagero, a teoria mais responsável pela própria existência da IA na educação. Os primeiros tutores cognitivos (por exemplo, os tutores baseados em ACT-R, de Anderson) [[embodied-learning|corporificaram]] o pressuposto de que a aprendizagem poderia ser modelada como regras de produção e de que um sistema poderia rastrear quais regras um estudante havia dominado. Isso produziu a arquitetura canônica que ainda define o campo: um modelo de domínio, um [[student-modeling|modelo do estudante]] que rastreia o estado de conhecimento de quem aprende, e um modelo [[pedagogy|pedagógico]] que adapta a instrução — todos de origem cognitivista. O [[knowledge-tracing|rastreamento de conhecimento]] moderno (bayesiano, de aprendizado profundo e baseado em TRI) e o [[cognitive-diagnosis|diagnóstico cognitivo]] dão continuidade a essa tradição. O mesmo pressuposto sustenta a [[intelligent-tutoring|tutoria inteligente]], a [[adaptive-learning|aprendizagem adaptativa]] e a [[personalized-learning|aprendizagem personalizada]], que a base de conhecimento agrupa sob o guarda-chuva [[student-modeling|Modelagem do estudante e instrução adaptativa]].

### A carga cognitiva e o desenho da instrução

A Teoria da Carga Cognitiva (CLT) é o framework cognitivista mais amplamente aplicado no [[learning-design|desenho instrucional]]: ela distingue carga intrínseca (complexidade da tarefa), carga extrínseca (atrito de apresentação) e carga pertinente (esforço de construção de esquemas). Uma IA bem desenhada deveria reduzir a carga extrínseca preservando o processamento pertinente; uma IA mal integrada reduz as três, deixando tarefas concluídas com uma aprendizagem vazia. O enquadramento da memória de trabalho na CLT também é central para os debates sobre [[cognitive-offloading|descarregamento cognitivo]] — se a IA reduz a carga extrínseca prejudicial ou interrompe o processamento pertinente que produz a aprendizagem.

A carga acompanhou como o esforço estava organizado, e não quanto foi gasto: entre 67 professores em formação inicial que desenhavam planos de aula com GenAI, o grupo de maior qualidade não diferiu no esforço relatado (2,85 vs. 3,26), mas relatou menor demanda mental (3,09 vs. 4,03) e menor frustração (2,12 vs. 3,82) ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang et al. (2026)]]).

A Teoria Cognitiva da Aprendizagem Multimídia (CTML), de Mayer, aplica os mesmos pressupostos de memória de trabalho aos próprios materiais, e suas prescrições são excepcionalmente concretas: quem aprende se sai melhor com palavras e imagens juntas do que apenas com palavras, quando o material extrínseco é excluído, quando a lição é segmentada e conduzida pelo ritmo do usuário em vez de apresentada como uma única unidade contínua, quando as palavras e imagens correspondentes aparecem próximas e ao mesmo tempo, e quando a narração é conversacional e em uma voz humana amistosa, e não formal ou gerada por máquina.

### Atenção: medida constantemente, definida raramente

O cognitivismo colocou a atenção entre seus processos centrais e depois deixou o termo solto, e a literatura de educação com IA levou essa soltura adiante. Nos estudos aqui reunidos, o termo nomeia três coisas diferentes: para onde o olhar aponta, se a mente permanece na tarefa e quanto esforço de controle a tarefa recruta. Cada uma tem sua própria medida, e confundi-las é a razão pela qual números de acurácia viajam mal entre artigos.

A detecção de devaneio mental mostra o custo dessa soltura. Bodonhelyi e colegas revisaram 60 estudos e então reexecutaram 14 conjuntos de dados sob um único protocolo independente de pessoa: a AUC média caiu de 87,6% conforme relatado para 59,1% quando o modelo foi testado em aprendizes não vistos ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Todas as modalidades ficaram acima do acaso e nenhuma o superou por muito, que é o estado honesto da arte para [[sensor-and-gaze-analytics|sensoriar a atenção]] em salas de aula.

A atenção também é um resultado que se acusa o uso de IA de degradar, e a evidência se divide por mecanismo. Entre 530 estudantes universitários, as estratégias que coocorreram com menor distração digital foram as de autorregulação — estabelecimento de metas, estruturação do ambiente, gestão do tempo —, e não a força de vontade ([[decreasing-digital-distraction-college-online-learning-2026|Shi et al., 2026]]). Treze crianças de seis a sete anos e dezesseis adultos sustentaram a mesma conversa de cinco minutos com o ChatGPT num escâner; os adultos mostraram conectividade intra-rede mais forte nas redes frontoparietal (F(1,27) = 8,77, P = 0,006) e de saliência (F(1,27) = 5,65, P = 0,025), e as crianças não ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al., 2026]]). Isso é uma diferença pequena de desenvolvimento numa tarefa, não um veredito sobre capacidades de atenção.

Para a prática, a distinção importa: uma ferramenta que relata "atenção" normalmente relata olhar ou um classificador de fora-da-tarefa, e nenhum dos dois autoriza a afirmação de que o aprendiz está engajado ou aprendendo. Veja [[student-engagement|engajamento do estudante]] para o lado do resultado.

### Cognitivismo versus behaviorismo e construtivismo

- **versus [[behaviorism|behaviorismo]]:** O behaviorismo explica a aprendizagem como mudança comportamental observável por meio de reforço e exercício repetitivo; o cognitivismo insiste nas representações internas e rastreia estados mentais. A prática de IA frequentemente exibe uma lacuna de "construtivismo no nome, behaviorismo na prática", mas os desenhos cognitivistas (modelagem do estudante, rastreamento de conhecimento) são distintos do exercício-e-feedback puramente behaviorista porque *representam e se adaptam ao conhecimento inferido de quem aprende*, em vez de meramente reforçar respostas.
- **versus [[constructivist|construtivismo]]:** O construtivismo sustenta que os [[learners|quem aprende]] constroem ativamente significado por meio da experiência; o cognitivismo enfatiza a codificação precisa de conhecimento (frequentemente pré-estruturado) e de habilidades. A linhagem cognitivista da AIED (domínios estruturados, componentes de conhecimento explícitos) às vezes é criticada como behaviorista ou transmissiva demais pelos construtivistas, enquanto o cognitivismo responde que representar e rastrear o conhecimento é o que possibilita uma instrução genuinamente adaptativa.
- **versus as [[learning-sciences|ciências da aprendizagem]]:** O cognitivismo fornece os mecanismos com os quais aquele campo desenha — memória de trabalho, codificação, recuperação, componentes de conhecimento decomponíveis —, mas não é, ele próprio, orientado ao desenho. Ele explica como a aprendizagem acontece; as ciências da aprendizagem perguntam como construir ambientes nos quais ela acontece e submetem esses desenhos ao teste empírico.

### A tensão da era da IA: a fronteira do cognitivismo está sob pressão

A [[generative-ai|IA generativa]] ao mesmo tempo estende e desafia o cognitivismo. Ela o estende ao tornar as representações de conhecimento mais poderosas (LLMs como motores de conhecimento que podem ser rastreados via [[knowledge-tracing|rastreamento de conhecimento]] e adaptados via [[student-modeling|modelagem de quem aprende]]). Ela o desafia ao complicar onde a cognição "está": quando a IA realiza raciocínio, memória e até funções metacognitivas, o pressuposto cognitivista de que a aprendizagem é processamento interno na mente individual fica abalado — como argumentam a [[distributed-cognition|cognição distribuída]], a [[ai-cognitive-partner-co-regulation-learning|corregulação]] e os enquadramentos pós-humanos, para quem a cognição pode ser distribuída entre sistemas humanos e artificiais. Ainda assim, a pergunta cognitivista permanece a questão central do campo: *quem aprende internaliza o conhecimento, ou a ferramenta o retém?* É a pergunta do descarregamento cognitivo e da lacuna entre desempenho e aprendizagem em sua forma mais pura.

Um experimento de 2026 dá ao lado da memória dessa fronteira um modo de falha concreto. Apenas 44,8% de 328 adultos que leram um resumo de IA enganoso depois identificaram corretamente um detalhe do vídeo, contra 83,6% que leram um resumo consistente. O rótulo de IA ou humano não fez diferença, e nem a confiança autorrelatada na IA. ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). Isso é memória da fonte, e não aprendizagem de sala de aula, mas um resumo fluente pode sobrescrever o registro que quem aprende tem da fonte, o que importa para estudo e avaliação.

## Implicações para o desenho e a pesquisa

1. **Desenhe para a internalização, não apenas para o desempenho.** A AIED cognitivista deveria ser avaliada por quem aprende conseguir recuperar e aplicar o conhecimento *sem* a ferramenta — não pelo desempenho assistido. Essa é a [[ai-misuse-learning-harm|lacuna entre desempenho e aprendizagem]] e a justificativa para mensurar a [[transfer-of-learning|transferência]] não assistida.
2. **Represente quem aprende, não apenas responda.** Vincule [[student-modeling|modelagem de quem aprende]] e [[knowledge-tracing|rastreamento de conhecimento]] estruturados ao diálogo com IA para que o sistema se adapte ao conhecimento inferido, em vez de responder com fluência, mas às cegas.([[educlaw-bench-pedagogical-llm-agents-2026|Lee, 2026]])
3. **Respeite os limites da memória de trabalho.** Aplique a Teoria da Carga Cognitiva à UX de IA: reduza a carga extrínseca (atrito, interfaces sobrecarregadas) preservando o processamento pertinente ([[desirable-difficulties|dificuldade produtiva]], prática de recuperação), em vez de minimizar toda a demanda cognitiva.
4. **Calibre a metacognição.** Como a [[metacognition|metacognição]] governa quando quem aprende escolhe descarregar, ensinar a calibração (saber o que se consegue fazer de fato sem ajuda) é uma resposta cognitivista ao excesso de confiança (veja [[cognitive-offloading|descarregamento cognitivo]]).

O desenvolvimento é uma questão separada: esses mecanismos são tratados como estáveis, enquanto a [[developmental-psychology|psicologia do desenvolvimento]] pergunta como eles mudam com a idade e o que isso significa para o uso de IA por faixas etárias.

## Ideias equivocadas comuns

- **"As representações mentais são inobserváveis, então as afirmações cognitivas sobre a aprendizagem são suposições."** Reconstruir imagens a partir do **EEG** de quem aprende durante vídeos de ciências mostrou que **a fidelidade da representação acompanhava o desempenho no teste** (coeficiente de regressão **0,8481, R² = 0,79**). A premissa cognitivista da representação interna é mensurável, e a medida previu o desfecho.
- **"Um R² alto significa que a representação explica a aprendizagem."** R² = 0,79 é uma associação forte entre fidelidade e desempenho no mesmo material. Não estabelece que elevar a fidelidade eleva o desempenho, que é a afirmação de intervenção.
- **"Os componentes de conhecimento são uma ficção de modelagem conveniente."** A decomponibilidade é o que torna possíveis o [[knowledge-tracing|rastreamento de conhecimento]] e o [[cognitive-diagnosis|diagnóstico cognitivo]], e os métodos funcionam na medida em que o pressuposto se sustenta. Tratá-lo como ficção descarta a razão pela qual os métodos produzem estimativas utilizáveis — enquanto tratá-lo como fato exagera o que um modelo ajustado diz sobre uma mente.
