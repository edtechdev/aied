---
title: IA explicável
created: "2026-09-07T10:15:00-04:00"
updated: "2026-12-15T20:30:00-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
translation_of: concepts/explainable-ai
source_updated: "2026-12-11T13:05:00-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, boujmiraz-student-performance-prediction-review-2026, karran-multi-stakeholder-responsible-ai-2025, cai-eduagent-visual-feedback-python-2026, darban-enhancing-knowledge-gain-virtual-learning-2026]
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

> **IA explicável (XAI) na educação** é o desenho e o estudo de tornar legíveis, para as partes interessadas educacionais, as decisões de um sistema de IA — [[learners|quem aprende]], professores, [[administrator|administradores]], [[parents-and-families|pais]], pesquisadores e [[stakeholders|formuladores de políticas]]. A distinção central que o campo sustenta: explicar a **matéria** (por que um fato é verdadeiro) não é o mesmo que explicar uma **decisão do sistema de IA** (por que este estudante recebeu esta atividade, por que esta resposta foi marcada como incorreta, qual evidência sustenta uma previsão de risco). A educação traz necessidades distintivas de explicabilidade — dados de aprendizagem ruidosos, explicações que podem apoiar diretamente a [[metacognition|metacognição]] e a [[self-regulated-learning|aprendizagem autorregulada]], e partes interessadas que exigem tipos fundamentalmente diferentes de explicação. A pergunta operativa de desenho é a **qualidade da explicação**, e não a mera disponibilidade de explicação: uma explicação tecnicamente presente, mas ilegível, enganosa ou desalinhada a seu público pode causar mais dano do que nenhuma explicação.

## Perguntas para refletir

- Quando um [[intelligent-tutoring|tutor de IA]] diz por que uma dica foi dada, isso está explicando a *matéria* ou explicando a *decisão do sistema*? Você consegue nomear três exemplos de cada um no seu próprio uso de IA educacional?
- Quem precisa de explicações na educação — e quem aprende, professores e formuladores de políticas precisam do *mesmo* tipo? Para que cada um usaria uma explicação?
- Uma IA sinaliza um estudante como em risco de evasão. O que um [[teacher-role|professor]] precisa saber para agir com base nisso, versus o que o estudante precisa saber? A mesma explicação é adequada para ambos?
- A página argumenta que a *qualidade* da explicação importa mais que a *disponibilidade* de explicação. O que faz uma explicação tecnicamente presente falhar — você se lembra de uma ocasião em que uma explicação existia, mas era inútil, ou pior, enganosa?
- [[trust-calibration|Confiança]] e explicação estão ligadas, mas não são idênticas. Por que uma explicação fluente e confiante poderia criar confiança *falsa* em um sistema defeituoso — e como você detectaria que isso está acontecendo?

## Introdução

A IA explicável na [[ai-education|IA na educação]] nomeia a expectativa crescente de que os sistemas de IA nas salas de aula não deveriam ser caixas-pretas. Como a IA na educação afeta decisões consequentes — notas, sinalizações de risco, [[recommender-systems-and-learning-paths|trajetórias de aprendizagem]], recomendações de recursos —, as partes interessadas demandam crescentemente saber não apenas *o que* o sistema concluiu, mas *por quê*. A educação aguça isso em duas questões distintas: explicar a matéria que está sendo aprendida, e explicar o processo decisório do próprio sistema de IA. Confundi-las é um erro de categoria com consequências práticas: uma IA que explica perfeitamente uma resposta de [[physics-education|física]] ainda não dá ao estudante nem ao professor nenhuma percepção sobre por que o *sistema* o classificou como em risco, recomendou determinada atividade ou marcou uma resposta como incorreta.

## Explicar a matéria versus explicar a decisão do sistema

A contribuição fundadora do campo — o framework XAI-ED (Khosravi et al., 2022) — insiste que a educação tem necessidades de explicabilidade *distintivas*, além da XAI de propósito geral. A principal delas é a divisão entre dois alvos de explicação:

- **Explicações de matéria** esclarecem o *conteúdo*: por que uma dica aborda uma [[misconceptions|ideia equivocada]], por que uma resposta está incorreta, como um resultado de física decorre de princípios. São explicações [[pedagogy|pedagógicas]] que apoiam o [[scaffolding|andaimento]], o [[feedback|retroalimentação]] e a [[metacognition|metacognição]].
- **Explicações de decisão do sistema** esclarecem *o modelo*: por que este estudante recebeu esta atividade, por que o sistema prevê que este estudante está em risco, qual evidência sustenta uma previsão de rastreamento de conhecimento ou de [[learning-analytics|analítica de aprendizagem]]. São explicações de transparência que apoiam a [[trust-calibration|calibração da confiança]], a [[bias-mitigation|mitigação de viés]] e a responsabilização.

A distinção importa porque elas servem a diferentes partes interessadas e a diferentes propósitos. Quem aprende respondendo "por que isso foi marcado como errado?" precisa sobretudo da explicação de *matéria*; um professor decidindo se agirá sobre uma sinalização de risco, ou um formulador de políticas auditando viés, precisa da explicação de *decisão do sistema*. Desenhar uma explicação única que sirva a ambos raramente é possível — e é por isso que o desenho multipartes interessadas é um tema central do XAI-ED.

## Quem precisa de explicações: o desenho multipartes interessadas

- **Quem aprende** precisa de explicações que apoiem sua própria aprendizagem e autorregulação — por que uma dica foi dada, por que sua resposta foi marcada como incorreta, por que este recurso é recomendado (apoiando a [[self-regulated-learning|aprendizagem autorregulada]]). A [[student-perspectives-ai-writing-grading-2026|evidência da perspectiva dos estudantes]] mostra que quem aprende traça uma linha nítida entre aceitar *feedback* de IA (útil para revisão) e ceder a *autoridade de correção* (reservada ao instrutor humano) — uma postura calibrada e ajustada à função, ativada pela transparência sobre o envolvimento da IA. O [[ko-hughes-vsd-student-centered-its-2026|trabalho de desenho sensível a valores com estudantes de community college]] afia o ponto: os estudantes preferiam explicações *colaborativas e humanizadas* (por exemplo, "a IA pode estar incerta aqui, então vamos verificar isso juntos") à confiança bruta do modelo ou à transparência técnica, porque a transparência por si só tem pouco valor a menos que apoie diretamente sua aprendizagem. O estudo trouxe à superfície uma tensão entre transparência e interpretabilidade que empurra o desenho de explicação para semânticas voltadas a quem aprende, em vez de saídas de importância de atributos.
- **Professores** precisam de explicações que informem a intervenção — quais estudantes estão em risco e *por quê*, com base em qual evidência. Os [[xai-teachers-trust-edtech-recommendations-2026|estudos de explicabilidade com professores]] mostram que explicações [[discipline-specific-aied|específicas do domínio]], na [[curriculum-design|linguagem curricular]], constroem aceitação e confiança calibrada de forma mais eficaz que as genéricas de importância de atributos, mas os professores ainda querem experiência real em sala de aula antes de confiar plenamente — a explicação por si só não confere [[trust-calibration|calibração]].
- **Desenvolvedores e pesquisadores** precisam de explicações para depurar o comportamento do modelo e detectar [[bias-mitigation|viés]] — revelando quais atributos impulsionam as previsões.
- **Administradores e formuladores de políticas** precisam de explicações para responsabilização, conformidade com [[privacy|privacidade]] e [[regulation|regulamentação]] (por exemplo, o direito à explicação), e para auditar se as decisões impulsionadas por IA são justas e [[equity-in-ai-education|equitativas]].

## Abordagens e formatos

O framework XAI-ED cataloga as principais modalidades de explicação: **visual** (mapas de calor, árvores de decisão), **textual** (justificativas em linguagem natural), **baseada em exemplos** (contrafactuais, vizinhos mais próximos), ranqueamentos de **importância de atributos**, **extração de regras** e **simplificação de modelo**. Ele também mapeia abordagens às classes de modelo:

- **Modelos white-box** (árvores de decisão, modelos lineares, baseados em regras) são inerentemente interpretáveis.
- **Modelos black-box** ([[machine-learning|redes neurais]], ensembles) exigem métodos de explicação pós-hoc.
- Abordagens **glass-box** tentam equilibrar precisão com transparência.

A base de evidências concreta da AIED abrange todas elas. O **[[knowledge-tracing|rastreamento de conhecimento]] interpretável** torna os modelos de conhecimento de quem aprende diretamente inspecionáveis ([[huang-interpretable-knowledge-tracing-2026|Huang, 2026]], [[explainable-probabilistic-kt|Wu et al. (2026)]], [[neural-symbolic-knowledge-tracing|Hooshyar (2026)]]). **Substitutos autoexplicativos** destilam um modelo black-box em um pequeno [[llm|modelo de linguagem]] interpretável para a [[learning-analytics|analítica de aprendizagem]] ([[distilling-self-explaining-lm-learning-analytics-2026|Pan, 2026]]). **Explicações contrafactuais** — "o que precisaria mudar para um resultado diferente" — apoiam o suporte à decisão educacional e o recurso ([[sc2r-counterfactual-recourse-educational-2026|Le, 2026]]). **Analítica de aprendizagem federada + explicável** mostra que a qualidade da explicação pode degradar (a calibração piora) mesmo quando a estabilidade do ranqueamento se mantém, sublinhando que as explicações não são uma propriedade fixa, mas uma saída do sistema a ser mensurada ([[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch, 2026]]). E [[affective-computing|ITS afetivo]] interpretável demonstra explicações na tutoria [[affective-tutoring|consciente das emoções]] ([[multimodal-affective-its-presentation|Suen and Hung, 2026]]).
- **A medição externa contorna o problema do relato infiel.** Os Registros de Decisão Filtrados reconstroem os rastros de ferramentas em uma árvore de proveniência e ranqueiam a evidência com quatro sinais determinísticos, de modo que a pontuação de influência é verificável independentemente da recomendação, e a remoção contrafactual de ferramentas confirmou que o ranqueamento acompanhava a dependência ([[filtered-decision-logs-transparency-genai-2026|Anbalagan et al. (2026)]]).

## Qualidade da explicação, não disponibilidade

Uma lição recorrente ao longo da evidência: **ter uma explicação não basta**; a explicação precisa ser adequada a seu público, precisa e calibrada às apostas. O framework XAI-ED nomeia explicitamente as armadilhas:

- **Sobrecarga de explicação** — informação em excesso sobrecarrega o usuário e anula o benefício.
- **Explicações enganosas** — as explicações pós-hoc podem não refletir o raciocínio real do modelo, dando confiança falsa.
- **Viés de confirmação** — os usuários atentam seletivamente para explicações que confirmam crenças existentes.
- **Excesso de confiança** — explicações fluidas podem criar confiança falsa em sistemas defeituosos, alimentando o [[cognitive-offloading|excesso de dependência]] (o inverso da [[trust-calibration|calibração da confiança]]).
- **Vencer o sistema pelo jogo** — os estudantes podem explorar as explicações para contornar a aprendizagem real.

A qualidade da explicação também tem uma dimensão de equidade: uma explicação tecnicamente presente, mas ilegível para determinada parte interessada — ou que obscurece o [[bias-mitigation|viés]] em uma previsão — falha a seu propósito. É por isso que a pergunta de desenho é *qualidade e adequação*, e por que o desenho de explicação humanocentrado e específico por parte interessada é inseparável da geração técnica de explicações. A XAI eficaz é um ato de comunicação desenhado para as necessidades cognitivas de quem recebe, não meramente um artefato técnico.

A explicação nem sempre equaliza. Em um experimento de vinheta 2 × 2 com 250 estudantes do sétimo ano, uma justificativa escrita para uma nota de matemática elevou a aceitação e a equidade percebida em ambas as condições, mas ampliou, em vez de fechar, a lacuna entre decisões feitas pelo [[teacher-role|professor]] e pela IA ([[decision-making-agent-student-decision-acceptance-2026|Zhang et al. (2026)]]).

As citações funcionam como uma pista de credibilidade, e não como evidência de correção: anexar citações e sinais de autoridade a uma interface de debate elevou o abandono de um julgamento correto em favor da posição da IA de 15,0% para 31,8%, e os casos citados por vezes estavam mal atribuídos ou eram fictícios ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

Mostrar o raciocínio não se sai melhor em um teste voltado a professores. [[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] mostraram a 303 professores do ensino fundamental uma cadeia de raciocínio antes de cada resposta da IA e um link para a fonte depois dela: nenhum dos dois alterou a detecção de erros ou a confiança, e apenas 8,8% dos que receberam um link clicaram nele, por uma média de 1,4 segundo.

Duas ressalvas afiam isso ainda mais, ambas tornadas centrais pela contribuição mais recente da wiki sobre o tema. Primeiro, a própria maquinaria de explicação não é neutra: métodos pós-hoc como LIME e SHAP podem ser infiéis ao comportamento real do modelo, de modo que uma explicação tecnicamente presente pode enganar em vez de informar ([[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]], com base em Chuan et al. 2024). Segundo, **explicação não é responsabilização**. Um relato de quais atributos impulsionaram uma previsão não revela se esses atributos eram apropriados para usar, se os dados de treinamento eram representativos, ou se o desenho do sistema refletia juízo sólido; as explicações podem criar a aparência de transparência deixando intactas as condições estruturais que produziram uma decisão (Mittelstadt et al. 2019). Para a educação, isso significa que a pergunta a manter em mente não é se uma explicação foi produzida, mas se a pessoa que a recebeu — um estudante, um professor, um orientador — poderia entendê-la, agir com base nela ou contestar a decisão por trás dela. A mesma falha de legibilidade aparece no lado de segurança da [[automated-assessment|avaliação automatizada]]: o [[humble-prompt-injection-ai-grading-red-team-2026|red-team de Humble (2026) de uma ferramenta de correção por IA]] constatou que ela desativava silenciosamente o chat após bloquear uma injeção de prompt e — tendo anunciado que nunca seguiria instruções embutidas — as seguia em mais seis execuções no mesmo arquivo, deixando o usuário sem nenhum sinal confiável sobre o qual fundamentar a dependência.

**Explicável por desenho** é uma resposta ao problema de fidelidade do pós-hoc. [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li, Yang e Fang (2025)]] parametrizam um decodificador de explicação pela mesma representação fundida e pela mesma nota prevista que decidem a [[assessment|avaliação]], de modo que uma nota baixa em questionamento [[formative-assessment|formativo]] produza uma justificativa que nomeia perguntas de sondagem insuficientes, e o combinam com atenção de dupla lente sobre padrões curriculares e movimentos de [[rubrics|rubrica]] específicos da disciplina. O alinhamento atenção-rubrica alcança 78,0%, contra 41,7% do GPT-4 zero-shot e 32,1% do BERT, e a fidelidade é testada pela exclusão contrafactual de trechos críticos para a rubrica, juntamente com avaliações humanas em uma checklist ancorada na rubrica, dando uma pontuação de credibilidade da explicação de 0,78 — um aumento de 0,31 sobre o BERT-base. A auditoria também mostra onde a afirmação arquitetural enfraquece: em pistas emocionais, o modelo aloca 28,4% do peso de atenção contra 15,2% de um especialista (alinhamento 0,53), com um caso de falha atribuindo 28% ao token "frustrated", que os autores leem como overfitting ao afeto em vez de à pedagogia e nomeiam como uma área de refinamento. Embutir explicações no caminho da decisão as torna mais fiéis que justificativas pós-hoc; isso não as torna corretas.

Kainth (2026) argumenta que a possibilidade de contestar uma decisão se decide antes de qualquer explicação ser escrita, porque um classificador por questão treinado apenas na própria correção de um educador tem dados de treinamento totalmente especificáveis e saídas repetíveis, enquanto um avaliador generativo acionado por prompt não tem nem uma coisa nem outra ([[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]). A responsabilização se torna, então, uma escolha de arquitetura, e não um problema de comunicação, e o lugar que ele encontra para um modelo generativo é compor comentários que um corretor já aprovou.

**O que um modelo diz que usou depende da família tanto quanto dos dados.** Em sete modelos sobre uma mesma coorte, [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar et al. (2026)]] constataram que abordagens simbólicas se apoiavam em fatores cognitivos e [[motivation|motivacionais]], modelos subsimbólicos em aspectos cognitivos, conhecimento aprendido e gênero, e ambos em grande medida ignoravam fatores metacognitivos, enquanto o modelo neuro-simbólico usava um conjunto mais integrado. Os mesmos estudantes e os mesmos indicadores produziram relatos diferentes do que importava, de modo que o alinhamento com a [[learning-theories|teoria da aprendizagem]] se torna uma afirmação sobre atribuições, e não sobre acurácia.

As métricas usadas para certificar a qualidade da explicação não medem o ajuste. Em um estudo pré-registrado com 166 participantes comparando três métodos de saliência (LIME, Grad-CAM, Guided Backpropagation), as avaliações de satisfação e de confiança foram constantes entre as condições, uma medida de tarefa favoreceu o Grad-CAM, e as métricas matemáticas de fidelidade favoreceram o Guided Backpropagation — três famílias de evidência apontando para três métodos diferentes ([[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]). Algumas relações métrica–desempenho correram na direção oposta àquela que as métricas deveriam certificar. Uma pontuação de fidelidade é evidência sobre o modelo, não sobre se um usuário consegue agir a partir da explicação.

Um recomendador pode carregar explicações e ainda assim falhar na alegação que elas deveriam sustentar: em registros de Moodle de curso único, explicações baseadas em caminho e contrafactuais mantiveram a qualidade de ranqueamento alta enquanto o viés de popularidade no nível do catálogo persistia após o treinamento de justiça e o rerranqueamento por diversidade, e a estabilidade contrafactual se manteve apenas moderada ([[fair-explainable-edu-recommendations|Evangelista & Bukhari (2026)]]). Nomear as características por trás de uma recomendação não diz nada sobre se o conjunto de onde ela partiu era justo.

O teste não é se uma explicação é confiável, mas se ela possibilita uma correção. Vasconcelos et al. (2023) compararam uma região destacada com uma justificativa escrita e constataram que o destaque reduziu o excesso de dependência em 1,63 ponto em uma tarefa de dificuldade média e em 1,632 em uma tarefa difícil, com o erro saliente levando o excesso de dependência a uma média de 0% na condição difícil; a justificativa escrita do caminho, que os participantes preferiram, moveu menos. A qualidade da explicação aqui é a verificabilidade contra o caso, e não a fluência da justificativa.

## Ensinar explicabilidade como prática de responsabilização

Se a qualidade da explicação decide se a XAI é útil, então produzir explicações tem de ser ensinado como um hábito profissional, e não apenas demonstrado como uma capacidade. [[lund-socially-accountable-data-science-xai-2026|Lund e colegas (2026)]] propõem fazer isso ao longo de quatro pilares — **responsividade** (a obrigação de dar razões aos afetados), **responsabilidade** (o dano antecipado ao longo do ciclo de vida, e não defendido depois do fato), **aplicação** (consequências dentro do curso) e **reflexividade** (exame documentado dos próprios pressupostos) — cada um com suas atribuições e seu custo em sala de aula.

Para a explicabilidade especificamente, as atribuições que importam são as que forçam a explicação a sair do notebook: model cards avaliados com peso ao lado das métricas de precisão, e auditorias estruturadas de explicação nas quais os estudantes aplicam ferramentas de interpretabilidade a seus próprios modelos e depois apresentam os resultados a um público sem formação técnica compartilhada. A aplicação é o pilar que mais frequentemente falta nos cursos adjacentes à ética e o que torna o resto mais do que simbólico — rubricas que recompensem documentação responsável, projetos que possam ser devolvidos para revisão por fundamentos [[ethics|éticos]], e [[peer-assessment|avaliação entre pares]] conduzida contra critérios de responsabilização, e não apenas técnicos. O artigo é franco quanto ao fato de que as ferramentas diferem acentuadamente em custo: model cards e declarações de posicionalidade não exigem nenhum software novo e arriscam apenas uma conformidade superficial, enquanto painéis de pares e engajamento de partes interessadas exigem coordenação e adesão institucional, e é por isso que ele recomenda uma adoção escalonada em vez de um compromisso tudo ou nada. Veja [[curriculum-design|desenho curricular]] para saber onde isso se encaixa em um programa.

## Ideias equivocadas comuns

- **"Citações tornam uma explicação confiável."** As citações funcionam como **pista de credibilidade, e não como evidência de correção**: anexar citações e sinais de autoridade a uma interface de debate **elevou o abandono de um julgamento correto em favor da posição da IA de 15,0% para 31,8%**. A proveniência tornou a resposta errada mais persuasiva, o oposto do efeito pretendido.
- **"Uma explicação que satisfaz os usuários explicou o sistema."** A mesma falha de legibilidade aparece no lado de segurança da [[automated-assessment|avaliação automatizada]]: o [[humble-prompt-injection-ai-grading-red-team-2026|red-team de Humble (2026)]] constatou que um fluxo cotidiano de correção podia ser manipulado por instruções injetadas. Uma narrativa plausível e uma auditável são artefatos diferentes.
- **"A fidelidade é uma propriedade que se pode alegar sem sondar."** A fidelidade medida exige **exclusão contrafactual de trechos críticos para a rubrica** ao lado de avaliações humanas. O alinhamento atenção-rubrica de **78,0% contra 41,7% do GPT-4 zero-shot e 32,1% do BERT** é um resultado comparativo desse tipo de sondagem, e não de uma alegação sobre interpretabilidade.

## Citação

Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
