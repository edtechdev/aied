---
title: Avaliação Oral
created: "2026-09-23T08:35:38-04:00"
updated: "2026-11-29T13:58:54-05:00"
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale]
type: concept
foundations: [academic-integrity, critical-thinking]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai, llm, speech-and-voice-technologies]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, ai-detection]
ethics: [trust]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
translation_of: concepts/oral-assessment
source_updated: "2026-11-29T09:15:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, assessment, authentic-assessment, assessment-validity, academic-integrity, automated-assessment, ai-detection, speech-and-voice-technologies, multimodal, anxiety-and-stress, feedback, higher-ed]
connected_articles: [ai-second-language-listening-speaking-assessment-2025, corbin-ai-glasses-wearable-ai-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, asynchronous-oral-assessment-2026, ai-supported-oral-assessment-tvet-2026, aivaluate-anxiety-assessment-2026, code-review-genai-cs1, multimodal-embodied-cognition-oral-explanations-2026, socratic-tests-conversational-assessment, tool-invariant-framework-agentic-ai, ai-standardized-patient-scaffolding-medical-2026, pgr-students-genai-uses-qualitative-2026, computing-assessment-genai-workshop-report-2026, assessment-feedback-trilemma-model-2026, onodipe-enhance-not-replace-ai-classroom-2026, deng-certification-consultation-university-teaching-2026, webb-davies-voice-first-written-assessment-2026, challen-conversational-assessment-chat-exams-2026]
connected_resources: [code-viva]
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

> **A avaliação oral** — a avaliação em que um aprendiz deve explicar, defender ou demonstrar compreensão na fala, ao vivo ou gravada: o viva voce, o exame oral, a defesa oral, a entrevista de revisão de código, a consulta clínica. Como a troca é em tempo real e as perguntas não precisam ser conhecidas de antemão, o formato resiste à substituição de texto gerado por compreensão de uma forma que tarefas [[authentic-assessment|autênticas]] para levar para casa não conseguem. Ele também carrega um problema de validade distintivo: orais medem fluência e confiança junto com conhecimento, de modo que o que eles certificam depende fortemente de como são projetados, quem está perguntando e como a fala do aprendiz é tratada como evidência.

## Questões a considerar

- Os orais são promovidos na era da IA porque uma máquina não pode sentar na sala e responder por você. No entanto, nenhum estudo nesse corpo de trabalho randomiza estudantes para avaliação oral ou escrita. O que você precisaria ver antes de tratar esse argumento como assentado?
- O mesmo corpo de trabalho relata dois mecanismos diferentes para a redução da [[anxiety-and-stress|ansiedade]]: remover a observação ao vivo do [[teacher-role|professor]] e familiarizar-se com o formato por meio da prática. Esses mecanismos implicam designs diferentes. Qual se encaixa no seu contexto, e em qual você confiaria para generalizar?
- A pontuação apenas de fala pode confundir fluência verbal com compreensão conceitual. Se um aprendiz gesticula corretamente, mas diz a palavra errada, ou diz a palavra certa sem compreendê-la, o que exatamente sua avaliação está medindo?
- Todo design oral neste corpus bate na mesma parede: tempo de pessoal e de sala. Se a restrição é vinte e oito horas de contato por semestre para quinze estudantes, a resposta honesta é um número menor de tarefas defendidas, uma equipe de ensino maior, ou um formato diferente?

## Introdução

A avaliação oral é um dos formatos de avaliação mais antigos e, durante a maior parte do século passado, um dos menos na moda: difícil de escalar, difícil de padronizar, difícil de defender em um processo de recurso. A [[generative-ai|IA generativa]] reverteu sua sorte. Quando uma submissão escrita pode ser produzida sob demanda por um modelo, o valor avaliativo do artefato desmorona, e a atenção passa para a avaliação da pessoa. Um aprendiz que precisa responder a uma pergunta não familiar em voz alta, em tempo real, está ao menos demonstrativamente presente e pensando.

Essa reversão agora é visível ao longo do corpus de pesquisa, mas de forma desigual. Alguns trabalhos tratam o exame oral como uma resposta de política à [[academic-integrity|integridade acadêmica]], alguns projetam um sistema automatizado para entregar ou pontuar desempenho oral em escala, e alguns perguntam o que a própria fala pode e não pode mostrar sobre a compreensão. As páginas conectadas abaixo discordam sobre quanto os orais de fato provam. Lidas em conjunto, elas apoiam uma afirmação mais estreita e mais defensável do que a habitualmente feita para eles.

## O que uma performance ao vivo pode certificar

[[fenton-oral-exams-ai-authentic-assessment-2025|Fenton (2025)]] faz a forma mais forte do argumento. Recorrendo à literatura sobre [[authentic-assessment|avaliação autêntica]], o caso do artigo pelo exame oral repousa sobre sua interatividade: as perguntas podem ser retidas até o momento do exame, as sondagens de acompanhamento podem ser improvisadas, e o aprendiz não pode ensaiar uma resposta a uma pergunta que não viu. O formato também bloqueia a memorização mecânica, porque a recordação é verificada por meio da explicação, e não da reprodução. O artigo é uma revisão e peça de posição na *Educational Researcher*, não um estudo empírico, e termina com treze recomendações de implementação numeradas em vez de evidência de resultados melhorados.

A versão honesta da afirmação de integridade é mais estreita do que frequentemente é enunciada. Os orais tornam a substituição mais difícil de esconder; o corpus não mostra que eles reduzem o uso de IA. No [[code-review-genai-cs1|estudo de revisão oral de código em CS1]], entrevistas semanais de quinze minutos carregavam setenta por cento da nota de cada tarefa, e os caracteres colados sobre o total ainda subiram de 61,0 por cento para 68,1 por cento (p < 0,0001) ao longo de três semestres, enquanto as notas de exame se moveram em dois por cento estatisticamente insignificantes. Noventa por cento dos estudantes disseram que as revisões os motivaram a entender melhor seu código, e sessenta e cinco por cento que elas os ajudaram a evitar o excesso de dependência da IA, mas o comportamento medido não seguiu. A avaliação oral mudou o que podia ser escondido, não o que os estudantes faziam.

A versão delimitada dessa salvaguarda aparece no modelo de avaliação de Webb-Davies, Ratner e Bassett, em que um viva é acionado apenas quando o avaliador não consegue reconstruir um vínculo plausível entre uma linha de base de raciocínio observada e a submissão final. Os autores são explícitos de que este não é um oral de rotina: ele pergunta como uma posição se desenvolveu ou por que uma evidência foi escolhida, e um relato confirmado não carrega penalidade. O design mantém a avaliação oral rara o suficiente para escalar, ao mesmo tempo que concede que o próprio juízo não pode ser automatizado ([[webb-davies-voice-first-written-assessment-2026|Webb-Davies et al., 2026]]).

## O espaço de design que o corpus realmente cobre

Os formatos no corpus abrangem uma ampla faixa de automação e sincronicidade, e cada um resolve uma parte diferente do problema.

**Ao vivo, humano, sincrono.** O viva voce examinado por [[aivaluate-anxiety-assessment-2026|um estudo de viva voce com trinta e cinco estudantes pré-universitários]] é a baseline: o mesmo professor, as mesmas perguntas, uma entrega face a face e outra mediada por um sistema de IA. O viva de doutorado aparece em [[pgr-students-genai-uses-qualitative-2026|um estudo qualitativo de quinze pesquisadores de pós-graduação]], onde os participantes argumentaram por deslocar o peso da avaliação em direção a ele com o raciocínio de que uma tese é mais fácil de falsificar e de que o viva deve ser feito presencialmente. Os autores aceitam esse raciocínio apenas em parte, já que um viva não é inerentemente à prova de assistência por IA.

**Gravado e assíncrono.** [[asynchronous-oral-assessment-2026|Avaliações orais assíncronas]] substituem a sala por uma resposta por webcam com tempo limitado e não revisável, cerca de trinta segundos de preparação e dois a três minutos de fala. No piloto relatado, as pontuações excederam as dos testes de múltipla escolha presenciais: mediana do meio de semestre 92,5 contra 70 (p < ,001) e mediana da final 94,2 contra 86,4 (p = ,002), com apenas correlações moderadas entre formatos. Os autores atribuem explicitamente a diferença ao formato, e não à aprendizagem, e o design carregava 7,5 por cento da nota do curso.

**Entrega e pontuação automatizadas.** [[ai-supported-oral-assessment-tvet-2026|Um sistema baseado em voz testado em classes vocacionais de automotiva e engenharia]] avaliou trinta e três aprendizes, dos quais vinte e um concordaram que a tarefa de voz ao vivo pareceu realista e nenhum discordou que falar em tempo real se adequava melhor à tarefa do que um [[eportfolio|portfólio escrito]]. As contagens de palavras para perguntas idênticas variaram de cinco a oito vezes entre os aprendizes, a fluência não conferiu vantagem de acurácia em itens fechados, e uma nota preliminar de agente igualou a do tutor humano em noventa e cinco por cento dos ensaios adjacentes de horticultura e laticínios. [[socratic-tests-conversational-assessment|Um teste socrático conversacional]] toma a rota de design oposta, mirando o questionamento conceitual; sua evidência é uma survey de autorrelato de noventa e oito estudantes, na qual 80,6 por cento concordaram que a IA deu suporte efetivamente e cinquenta e dois por cento relataram menos estresse do que nos exames tradicionais. Ambos os artigos medem aceitação, e não aprendizagem.

**A IA como andaime logístico para orais ao vivo monitorados por humanos.** Um terceiro arranjo mantém o instrutor como examinador e usa a IA para tornar viável o ensaio em pares. Nos [[onodipe-enhance-not-replace-ai-classroom-2026|cursos de estatística para negócios de Onodipe et al. (2025)]], orais ao vivo um a um pelo Zoom não conseguiam alcançar todos os estudantes dentro do limite de tempo, de modo que os estudantes trabalharam em pares em salas de breakout com um prompt estruturado de ChatGPT cobrindo os tipos de pergunta que o exame faria, enquanto o instrutor circulava pelas salas para sondar o raciocínio. O artigo relata a logística e a redução da carga do instrutor, mas nenhuma comparação de desfechos, de modo que é um design a testar, e não evidência de que o ensaio mediado por IA preserva o que um oral certifica. Seu interesse é que ele mira a restrição de agendamento e de horas de contato que Fenton nomeia sem automatizar nem a entrega nem a pontuação.

Um formato de ensaio pertence a este inventário: no AIView, 31 estudantes de computação tentaram uma sessão de entrevista técnica de 30 minutos com um examinador multiagente que falava suas perguntas e transcrevia suas respostas, e então pontuaram a tentativa com uma rubrica. Entre os 14 com experiência prévia em entrevistas, a ansiedade durante a prática foi menor que a ansiedade recordada da entrevista (M = 2,26 vs M = 4,10, d = 1,98), enquanto o esforço mental permaneceu em 2,90, de modo que o formato removeu a ameaça, e não o trabalho ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

**Evidência oral como defesa em vez de exame.** [[tool-invariant-framework-agentic-ai|Um framework de avaliação invariante a ferramenta]] emparelha quizzes em sala sem IA com defesas orais de dez minutos de trabalho assistido por IA com comentários removidos, pontuadas em compreensão de código, compreensão de método, terminologia, interpretação e verificação, com a verificação exigida para passar independentemente do total. O design é argumentado, e não validado; a própria aritmética do artigo para quinze estudantes é duas horas e meia de contato por tarefa e cerca de vinte e oito horas de contato por semestre ao longo de onze tarefas defendidas.

**Sondagem amostrada, não cobertura total.** Deng (2026) propõe examinar presencialmente uma amostra aleatória do próprio trabalho submetido pelo estudante, sob quatro condições de credibilidade: mais de um sondador, sessões gravadas e auditáveis, uma via de recurso e um consultor que não é o certificador ([[deng-certification-consultation-university-teaching-2026|Deng, 2026]]). O design é argumentado, e não testado, mas ele enfrenta a parede das horas de contato por amostragem, em vez de examinar tudo.

O formato de interação decide o que uma tarefa de fala mediada por IA consegue certificar. As tarefas de diálogo do Duolingo English Test, 713 delas no piloto, exigiam seleção de resposta em vez de fala reativa, o que os revisores argumentam desalinhar as demandas cognitivas da tarefa com o construto que o teste afirma medir ([[ai-second-language-listening-speaking-assessment-2025|Goh e Aryadoust (2025)]]).

O custo de preparação que torna os viva voce raros não é fixo. Um estudo de design science gerou dez perguntas por estudante a partir da própria submissão desse estudante, sequenciadas pelo nível de Bloom e revisadas pelo professor antes da entrega, sobre uma base de 83 registros e um piloto de 15 estudantes ([[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam et al., 2026]]). A viabilidade é o que o piloto mostra: as perguntas foram editadas pelo professor antes do uso e o estudo não relata nenhuma avaliação independente de sua qualidade, de modo que o custo de redação cai enquanto a qualidade da avaliação permanece não testada.

## Ansiedade, viés e a quem o formato desfavorece

Os orais são argumentados com base na inclusão, porque uma resposta falada é mais difícil de comprar do que uma escrita, e contra com a mesma base. [[fenton-oral-exams-ai-authentic-assessment-2025|Fenton]] cataloga os desafios diretamente: carga de agendamento, ansiedade e viés ao longo de gênero, etnia, língua e velocidade de resposta, mais os efeitos da correção não anônima. Contra isso, a evidência que o artigo cita sugere que os orais podem ser tão inclusivos quanto os exames escritos, inclusive para estudantes com dislexia, e que a não familiaridade, e não o formato em si, dirige a maior parte da ansiedade relatada; estudantes em um estudo citado estavam menos ansiosos em seus exames orais posteriores.

Onde a ansiedade genuinamente cai, a razão importa. No viva mediado por IA, a calma [[self-report-measures|autorrelatada]] foi significativamente maior do que na versão face a face (médias 6,50 contra 5,86, t(34) = −1,97, p = ,028), e a [[usability-research|usabilidade]] foi avaliada como boa. Mas a condição face a face pontuou significativamente mais alto em ajudar os estudantes a entender seu próprio trabalho (p = ,004). Remover a observação ao vivo do professor tornou os estudantes mais calmos e, por seu próprio relato, menos esclarecedores para si mesmos.

O que conta como evidência oral também é mais estreito do que parece. [[multimodal-embodied-cognition-oral-explanations-2026|Um estudo da evidência incorporada em explicações orais]] argumenta que pontuar a fala sozinha confunde fluência verbal com conhecimento conceitual e desfavorece aprendizes com dificuldade relacionada à linguagem, já que o gesto carrega uma compreensão que a transcrição perde. Sua demonstração é pequena: dois estudantes de engenharia explicando conceitos estatísticos, com gestos explicativos de alta confiança se agrupando em ideias particulares, formas quadradas e de caixa em cerca de cinquenta e quatro a sessenta e um por cento, e coordenação gesto–fala mais estreita acompanhando explicações mais coerentes.

## Pontuação, validade e o problema da escala

Três achados cortam contra a leitura das pontuações orais como [[learning-gains|ganhos de aprendizagem]]. O [[asynchronous-oral-assessment-2026|estudo do formato assíncrono]] renuncia aos ganhos de aprendizagem de sua própria vantagem de pontuação e relata concordância de repontuação instrutor-versus-modelo de ICC 0,73 no meio de semestre e 0,60 na final, o que limita até onde a pontuação por máquina pode ser confiada. Em [[ai-standardized-patient-scaffolding-medical-2026|um RCT com cem estudantes de medicina do terceiro ano]] comparando um sistema de paciente simulado contra material de caso de divulgação progressiva, o desempenho no exame final subiu (71,8 contra 55,6 por cento, g de Hedges = −0,81). As classificações de comunicação no OSCE também subiram (3,53 contra 2,64 em uma escala de cinco pontos), enquanto a acurácia diagnóstica binária foi estatisticamente idêntica (84 contra 86 por cento, P = 1,000). Uma leitura apenas de acurácia chamaria a intervenção de nula; uma leitura apenas de comunicação a chamaria de transformadora.

A restrição limitante é a equipe e o hardware, e não a [[pedagogy|pedagogia]], e o corpus é excepcionalmente franco sobre a aritmética: vinte e oito horas de contato por semestre para quinze estudantes, onze assistentes de ensino para uma turma de mais de cem no design do CS1, e um laptop atendendo doze aprendizes simultâneos na implantação vocacional offline. Nenhum ensaio randomizado de avaliação oral contra escrita existe em nenhum lugar deste corpo de trabalho, e todo estudo que mede a diferença é um design de instituição única sem grupo de controle. A avaliação oral é bem apoiada como uma resposta à substituição assistida por IA, e fracamente apoiada como uma melhora na aprendizagem.

Nenhum formato ocupa uma posição fixa nesse trade-off: a observabilidade da avaliação oral é uma escolha de design, e seu custo de viabilidade é algo que um programa distribui em vez de aceitar — a viabilidade é uma prioridade educacional, não a restrição que corrói a boa prática ([[assessment-feedback-trilemma-model-2026|Pedlow et al. (2026)]]).

A justificativa de integridade do oral também tem prazo: [[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al. (2026)]] argumentam que óculos e fones de IA podem entregar prompts encobertos em tempo real dentro de uma viva ao vivo, porque a IA vestível não produz desvio de olhar nem sinal detectável, de modo que os orais interativos já não estão imunes.

- **O teto da escala é a restrição de design.** Em um workshop com 73 educadores de [[cs-education|computação]], a avaliação oral e interativa foi relatada como a evidência mais forte disponível de compreensão individual e o remédio menos escalável. As mitigações que os participantes descreveram foram distribuição e amostragem: pools compartilhados de assistentes de ensino, [[peer-assessment|avaliação por pares]] ponderada abaixo de um [[summative-assessment|exame final]], e chamar um subconjunto rotativo de estudantes ([[computing-assessment-genai-workshop-report-2026|Akbar et al., 2026]]).
- **A conversa pontuada por máquina fica leniente onde o entrevistador dá andaimes.** [[challen-conversational-assessment-chat-exams-2026|Challen e Zilles (2026)]] separaram um entrevistador cego à [[rubrics|rubrica]] de um avaliador oculto; uma recorregação cega de 40 tentativas concordou em 35% e concedeu a nota máxima duas vezes onde o avaliador implantado a deu 20 vezes.

## Ideias equivocadas comuns

- **"A avaliação oral não escala."** No [[code-review-genai-cs1|estudo de revisão oral de código em CS1]], **entrevistas semanais de quinze minutos carregavam setenta por cento da nota de cada tarefa**, e os caracteres colados sobre o total continuaram informativos. O custo é real e o desenho é implementável na escala de um curso.
- **"Exames orais são mais brandos do que os escritos."** No piloto relatado, as pontuações **excederam as dos testes de múltipla escolha presenciais: mediana do meio de semestre 92,5 contra 70 (p < ,001) e mediana da final 94,2 contra 86,4 (p = ,002)**. A avaliação oral não foi a opção leniente.
- **"Um encontro simulado equivale a casos de divulgação progressiva."** Em [[ai-standardized-patient-scaffolding-medical-2026|um RCT com cem estudantes de medicina do terceiro ano]], o sistema de paciente simulado foi comparado **contra materiais de caso de divulgação progressiva** — um teste direto de equivalência, e não uma suposição dela.
