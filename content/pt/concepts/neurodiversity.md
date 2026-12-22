---
title: "Neurodiversidade"
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-10T20:26:29-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
translation_of: concepts/neurodiversity
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

> **Neurodiversidade** — o enquadre de que diferenças neurológicas como autismo, TDAH, dislexia e dispraxia são variações naturais da [[cognitive-psychology|cognição humana]], e não déficits a serem corrigidos. Na educação, uma abordagem afirmativa da neurodiversidade desenha ambientes de aprendizagem que acomodam e aproveitam essas diferenças, em vez de forçar conformidade a uma única norma cognitiva.

## Questões para considerar

- A página enquadra a neurodiversidade como diferenças neurológicas sendo variações naturais, e não déficits a consertar. Como essa mudança de enquadre muda o que "ajudar" alguém que aprende com autismo, TDAH ou dislexia deveria parecer no seu próprio contexto?
- Considere uma ferramenta de IA generativa que produz respostas longas e cheias de texto. Quem aprende neurodivergente ela poderia ajudar, e quem ela poderia desfavorecer — e você consegue pensar em escolhas de desenho que penderiam a balança para qualquer um dos lados?
- A IA que reduz [[cognitive-offloading|carga cognitiva]] pode apoiar quem tem dificuldade com função executiva ou expectativas sociais, mas a IA que encoraja dependência pode miná-lo. Onde você traça a linha entre apoio e dependência excessiva para uma pessoa específica?
- A página adverte que ferramentas de IA que presumem um estilo de comunicação dominante podem recapitular lacunas de equidade. Você se lembra de uma ocasião em que uma ferramenta ou sala de aula "tamanho único" presumiu que todo mundo aprendia da mesma forma, e o que isso deixou de ver?
- Como o neurotipo de alguém poderia mudar a forma como seus sinais comportamentais são interpretados em analytics de aprendizagem? Que risco surge quando a IA lê [[student-engagement|engajamento]] ou dificuldade sem saber como um cérebro particular funciona?
- A evidência mais forte desta página é de uma mudança geral de desenho que ajudou todos e fechou uma lacuna, e não de uma ferramenta construída para um diagnóstico. Por que mudanças universais poderiam superar as restritas a diagnóstico — e o que isso implica sobre como você gastaria um orçamento limitado de acessibilidade?

## Introdução

O paradigma da neurodiversidade desloca o objetivo do trabalho em [[special-education|educação especial]] e [[accessibility|acessibilidade]] de "consertar quem aprende" para "adaptar o ambiente". Ele se sobrepõe ao [[universal-design-for-learning|Desenho Universal para a Aprendizagem]] e à [[inclusive-learning|aprendizagem inclusiva]], mas enfatiza afirmar a identidade e o desenho baseado em forças em vez da acomodação-como-compensação.

Na era da IA, esse enquadre se torna um teste de desenho, e não um slogan. A [[generative-ai|IA generativa]] oferece promessa real para quem aprende neurodivergente — meios alternativos de engajamento, representação e expressão, apoio à função executiva e redução da carga externa — e risco real, já que ferramentas que presumem um estilo de comunicação dominante, condicionam apoio a um diagnóstico formal ou encorajam dependência podem desfavorecer exatamente quem elas alegam servir. Esta página mapeia o que a evidência realmente mostra, categoria por categoria, e onde ela se esgota.

## O que a pesquisa cobre

Duas revisões definem a forma do campo, e ambas descrevem fragmentação em vez de consolidação.

A [[assistive-tech-neurodivergent-higher-ed-review-2026|revisão de escopo PRISMA-ScR (Rempel et al., 2026)]] pesquisou cinco bases de dados e uma década de publicações (2015–2025), triando 766 registros até 40 estudos empíricos de tecnologias digitais assistivas para estudantes neurodivergentes no [[higher-ed|ensino superior]]. O campo se reorganizou em torno da [[generative-ai|IA generativa]] — 15 dos 40 estudos —, com formatos imersivos em segundo lugar, em 11. Sua crítica central é uma crítica de desenho: a acomodação individual e as ferramentas específicas de neurotipo organizadas em torno do diagnóstico formal não conseguem abordar diferenças funcionais que cortam entre neurotipos, portanto ela recomenda desenho universal e desenvolvimento participativo em seu lugar. Ela também nota que as ferramentas mais imersivas são as menos escaláveis.

- **As salas de aula do ensino fundamental mostram a mesma concentração.** Uma revisão de escopo de EdTech para salas de aula primárias neuroinclusivas (3.340 registros triados, 93 estudos) constatou evidência concentrada em aprendizes autistas e apoio acadêmico e cognitivo individualizado, com desfechos sociais, comunicativos e de interação entre pares negligenciados e o valor educacional validado principalmente por pesquisadores, e não pelos usuários da sala de aula ([[gibson-neuro-inclusive-edtech-scoping-2026|Gibson, Tervola e Goodacre (2026)]]).

A [[dabaghi-ai-dyslexia-education-review-2026|revisão interdisciplinar de IA para dislexia (Dabaghi, D'Urso e Sciarrone, 2026)]] cobre 2018–2024 ao longo de 72 estudos e conclui haver IA usada para detecção, apoio assistivo e [[personalized-learning|personalização]], com essas vertentes evoluindo em paralelo em vez de em integração, e o campo sendo mais impulsionado por oportunidade tecnológica que por teoria educacional consolidada. Sua pesquisa de detecção ([[sensor-and-gaze-analytics|EEG]], rastreamento ocular, modelos de [[machine-learning|aprendizado de máquina]]) mostra promessa diagnóstica para intervenção precoce, mas frequentemente precisa de equipamento especializado e condições controladas, o que limita o uso em salas de aula comuns. Esse é o teste prático que toda essa vertente continua falhando: o apoio precisa estar embutido na disciplina que o estudante realmente está cursando.

Um estudo primário observa o próprio uso, em vez de pesquisá-lo retrospectivamente. [[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff, Dommett e Compton (2027)]] reuniram 24 estudantes, 12 neurodivergentes e 12 neurotípicos, que resumiram fontes no Microsoft Copilot e narraram uma reprodução da própria sessão. Ambos os grupos resumiram, citaram fontes, reformularam e verificaram; os motivos diferiram. Os participantes neurodivergentes nomearam suas necessidades de processamento, usaram a ferramenta para conservar energia e administrar demandas executivas, descreveram-na como andaime para o trabalho acadêmico, e alguns humanizaram a interação, enquanto os relatos neurotípicos giraram em torno de velocidade e conveniência.

## Autismo e TDAH na sala de aula

O [[neurodivergent-computing-students|levantamento com 24 estudantes de computação neurodivergentes (autistas e/ou com TDAH) e 20 pares neurotípicos]], com quatro entrevistas em profundidade, concluiu haver desconforto significativo com tarefas que carecem de estrutura clara ou carregam expectativas ambíguas — e que as mesmas estruturas que servem a quem aprende neurotípico na [[active-learning|aprendizagem ativa]] colaborativa podem excluir pares neurodivergentes. Os autores o apresentam como preliminar e como um dos primeiros estudos a centralizar vozes neurodivergentes na [[cs-education|educação em computação]], o que é também uma medida de quão pouca evidência existe.

O [[adhd-video-segmentation-computing-education|estudo de segmentação de vídeo (Pimenova, Begel e colegas, 2026)]] é o resultado único mais forte desta página. Tratar [[video-education|vídeos instrucionais]] como um problema de processamento a posteriori — segmentando-os em blocos de instrução única com pausas fixas para reduzir carga externa — melhorou o desempenho de todos em um desenho intra-participantes (17 TDAH, 10 não-TDAH), e os erros e hesitações dos participantes com TDAH caíram à paridade com seus pares não-TDAH. Uma mudança equalizadora que não precisa de diagnóstico, nem de divulgação, nem de ferramenta separada é a demonstração mais limpa disponível de [[universal-design-for-learning|Desenho Universal para a Aprendizagem]] por meio de transformação automatizada de conteúdo.

## Dificuldades específicas de aprendizagem, dislexia e descarregamento cognitivo

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]] agruparam 29 estudos (quase-)experimentais de intervenções baseadas em IA para estudantes com deficiência e encontraram um efeito geral positivo médio (g de Hedges = 0,588, IC 95% [0,349, 0,826]) ao longo de 239 tamanhos de efeito de 41 amostras independentes. Dois detalhes importam mais que o destaque. O primeiro é que o efeito varia por categoria de deficiência: estudantes com dificuldades específicas de aprendizagem, com deficiência intelectual e do desenvolvimento, ou surdos, mostraram efeito maior (g = 0,952) que estudantes com transtorno do espectro autista (g = 0,368), embora os autores relatem a diferença como não estatisticamente significativa. O segundo é o viés de publicação: o teste de Egger foi significativo (β = 2,837, p < ,001) e o trim-and-fill reduziu a estimativa agrupada para g = 0,2694, ainda positiva. "Estudantes neurodivergentes" não é uma população só, e um efeito agrupado entre categorias não é uma promessa a nenhuma delas.

O lado do risco tem sua própria literatura. [[seung-basham-cognitive-offloading-swld-2026|Seung e Basham (2026)]] argumentam que a IA generativa mudou o descarregamento cognitivo de um auxiliar de estudo periférico para uma delegação de processos cognitivos de ordem superior, com implicações especialmente consequentes para estudantes com dificuldades de aprendizagem — quem tem maior probabilidade de receber o atalho e menor probabilidade de se beneficiar dele se o processo delegado era o ponto da tarefa.

## Função executiva e dependência

[[genai-reliance-executive-functioning-2026|Klarin, Hoff e Daukantaitė (2026)]] definem dependência de forma estrita — preferir a IA generativa ao próprio esforço ou ao apoio do [[teacher-role|professor]], mais dificuldade de iniciar o trabalho escolar sem ela — e a testam em duas amostras comunitárias suecas de adolescentes (849 estudantes do ensino médio inicial, n analítico = 735, e 898 do ensino médio final, n analítico = 839). As dificuldades de funcionamento executivo passavam pela [[technology-acceptance-model|utilidade percebida]] e pelo uso habitual até a dependência em ambas as amostras, com efeitos indiretos pequenos (β = ,10, IC 95% [,06, ,14] na amostra do ensino médio inicial; β = ,08, IC 95% [,04, ,12] na do ensino médio final). A leitura prática: os estudantes que mais precisam de apoio com a iniciação são aqueles para quem uma ferramenta conveniente se torna mais facilmente a rota padrão em vez de uma opção — e os tamanhos de efeito aqui são pequenos o bastante para que isso seja uma preocupação de desenho, e não um diagnóstico.

## Cautelas de desenho

- **O apoio condicionado a diagnóstico exclui quem ele não nomeia.** A crítica da [[meta-analysis-systematic-review|revisão de escopo]] aplica-se diretamente a como as funcionalidades de IA são implantadas: se uma funcionalidade é destravada por uma carta de acomodação, quem tem diferenças funcionais, mas nenhum diagnóstico, nunca a vê.
- **Processos dirigidos por detectores podem deter o uso legítimo de acomodações.** Quando uma tecnologia de linguagem funciona como acomodação eficaz para quem aprende de forma neurodivergente, uma proibição generalizada ou um processo dirigido por detectores que desencoraja seu uso legítimo levanta considerações de igualdade — o caso de má conduta anulado que a literatura sobre [[ai-detection|detecção]] documenta envolvia um estudante em um programa de apoio ao espectro autista ([[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]]).
- **Ferramentas podem excluir epistemicamente, e não apenas de forma ruim.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]] argumenta que dados de treinamento anglófonos e ocidentalocêntricos marginalizam modos de conhecer não hegemônicos, e coloca a situação de pessoas com deficiência no centro dessa crítica — um aviso de que uma IA "inclusiva" ainda pode codificar cujo conhecimento conta.
- **Sinais comportamentais são lidos por sistemas que não conhecem quem aprende.** A interpretação de [[student-engagement|engajamento]], dificuldade ou atenção em [[learning-analytics|analytics de aprendizagem]] e [[student-modeling|modelagem do estudante]] presume um padrão normativo de resposta; ver [[differential-effects-across-learner-groups|Efeitos diferenciais entre grupos de estudantes]] para a evidência de justiça sobre essa presunção.
- **A dependência é um desfecho de desenho, não uma falha de quem aprende.** Dada a via de dependência acima, a pergunta a fazer a qualquer funcionalidade de IA é se ela substitui o processo de ordem superior que a tarefa existe para construir — o ponto que Seung e Basham fazem para as dificuldades de aprendizagem.

## Onde a evidência é fina

- **Quase tudo aqui é de grupo único.** A metanálise sobre deficiência não tem comparador neurotípico, portanto ela estabelece que intervenções ajudaram, e não que ajudaram este grupo de forma diferente.
- **As amostras são pequenas.** Vinte e quatro estudantes e quatro entrevistas no estudo de computação; 17 e 10 no estudo de vídeo com TDAH; 72 estudos na revisão de dislexia, com as vertentes ainda desacopladas.
- **As fronteiras de categoria diferem entre estudos,** portanto a comparação entre estudos do "mesmo" neurotipo é limitada — e as diferenças entre categorias na metanálise são relatadas como não significativas.
- **Os próprios revisores do campo o descrevem como impulsionado pela tecnologia,** o que significa que a evidência de intervenção é fina exatamente onde a orientação de desenho é mais forte.

- **Já existe um estudo comparador para o uso de IA generativa.** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji et al. (2026)]] levantaram 477 estudantes universitários e de pós-graduação japoneses com e sem transtornos neurodesenvolvimentais e não encontraram diferença significativa entre os grupos quanto ao uso semanal, às habilidades autoavaliadas, aos benefícios percebidos ou às necessidades de apoio. Apenas as interações por voz e imagem ficaram ligeiramente mais altas no grupo com transtornos neurodesenvolvimentais, de modo que a lacuna de grupo único acima agora tem um comparador direto.

**Uma postura de ensino pode ser o alvo do desenho.** Um pequeno estudo de usuários com 21 jovens adultos, 10 deles com deficiências intelectuais e de desenvolvimento, constatou que os participantes ND trataram um robô movido a LLM como um parceiro ensinável, dando-lhe mais feedback e mais orientação ambiental que os participantes NT ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). O estudo ocorreu em uma casa simulada, não em uma sala de aula, mas sugere que a agência, e não apenas o apoio à tarefa, pertence ao briefing de desenho para aprendizes neurodivergentes.

## Conexões

A neurodiversidade se conecta à [[special-education|educação especial]], à [[inclusive-learning|aprendizagem inclusiva]], ao [[universal-design-for-learning|Desenho Universal para a Aprendizagem]] e à [[equity-in-ai-education|equidade na educação com IA]]. Ela informa tanto como a IA é implantada para a [[student-experience|experiência dos estudantes]] quanto como avaliações e programas de letramento são desenhados para serem justos ao longo da variabilidade cognitiva. Para como esses achados se situam ao lado de outros grupos de quem aprende — língua, gênero, status socioeconômico, geografia —, ver [[differential-effects-across-learner-groups|Efeitos diferenciais entre grupos de estudantes]].

A revisão de 28 estudos sobre IA para estudantes universitários com TDAH por [[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep, Ghosh e Natoli]] organiza a evidência em apoio, predição e ética. A predição é a parte mais fina: um modelo pupilométrico alcançou AUROC 0,856, enquanto um classificador SVM alcançou acurácia de 66,1 a 68,8 por cento, abaixo da utilidade clínica. A troca envolvendo a função executiva é o núcleo ético — uma ferramenta que compensa uma demanda também pode absorver a prática que teria construído a capacidade ([[executive-function|função executiva]]).

## Ideias equivocadas comuns

- **"A pesquisa em neurodiversidade é um canto nichado da [[ai-education|AIED]]."** O campo se **reorganizou em torno da [[generative-ai|IA generativa]] — 15 dos 40 estudos** —, com formatos imersivos em segundo lugar, com 11. A literatura se moveu com a tecnologia, em vez de se acumular em torno de questões estáveis.
- **"Mais IA para dislexia significa melhor apoio."** [[dabaghi-ai-dyslexia-education-review-2026|A revisão interdisciplinar da IA para dislexia (Dabaghi, D'Urso e Sciarrone, 2026)]] cobre **72 estudos entre 2018 e 2024** e constata que a IA é usada em uma ampla variedade de finalidades. A amplitude de aplicação não é evidência de eficácia para nenhuma delas.
- **"Acomodações são o enquadramento certo para quem aprende de forma neurodivergente."** [[neurodivergent-computing-students|Uma pesquisa com 24 estudantes de computação neurodivergentes e 20 colegas neurotípicos]], com quatro entrevistas em profundidade, encontrou necessidades que são **requisitos gerais de desenho** — tarefas estruturadas, equipes pequenas e consistentes, papéis explícitos —, e não ajustes individuais concedidos depois de um diagnóstico.
