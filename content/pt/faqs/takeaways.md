---
title: "Quais são as principais conclusões da pesquisa em IA na educação, e o que deveríamos fazer de forma diferente?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-13T02:24:00-05:00"
type: faq
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
weight: 110
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
source_updated: "2026-12-12T08:44:00-05:00"
translation_of: faqs/takeaways
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

## Se você só tem um minuto

Provavelmente, a conclusão mais importante da [[ai-education|pesquisa em IA na educação]] é que **a IA pode ajudá-lo a ter um desempenho melhor em uma tarefa e, ao mesmo tempo, deixá-lo menos capaz de fazer um trabalho semelhante sozinho.**

Ela também pode ajudá-lo a aprender a fazer coisas que antes você não conseguia fazer.

Por exemplo, suponha que você tenha dado a quase 1.000 estudantes do [[secondary-education|ensino médio]] alguns problemas de matemática para praticar. Alguns estudantes podiam usar seus livros e anotações, outros também podiam usar um [[conversational-ai|chatbot]] de IA de uso geral, e um terceiro grupo tinha acesso a um [[intelligent-tutoring|tutor de IA]] desenhado com a ajuda de seus professores.

**Qual grupo você esperaria que tivesse o melhor desempenho em uma prova posterior, quando nenhum dos estudantes pudesse usar IA?**

Eis o que [[generative-ai-guardrails-harm-learning|Bastani e colegas (2025)]] encontraram.

| Estudantes que usaram… | Desempenho nos problemas de prática | Desempenho em uma prova posterior sem IA |
| --- | --- | --- |
| Nenhuma IA | Grupo de comparação | Grupo de comparação |
| Um chatbot de IA de uso geral | 48% a mais | 17% a menos |
| Um tutor de IA desenhado para apoiar a aprendizagem | 127% a mais | Nenhuma diferença significativa |

As duas ferramentas de IA usavam o mesmo modelo por trás (GPT-4). Os professores ajudaram a desenhar uma delas para dar dicas, antecipar erros comuns e orientar os estudantes pelos problemas. A outra era semelhante ao que os estudantes encontrariam ao usar um chatbot de uso geral. As porcentagens são diferenças relativas em relação ao grupo que praticou sem IA.

Aliás, note que mesmo os estudantes que se saíram **127% melhor** nos problemas de prática não tiveram desempenho significativamente melhor na prova.

Em outro [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|experimento com estudantes universitários de física]], porém, os estudantes que usaram um tutor de IA desenhado especialmente tiveram mais que o dobro do [[learning-gains|ganho de aprendizagem]] mediano dos estudantes que participaram de uma sala de aula de [[active-learning|aprendizagem ativa]], em menos tempo. Isso valeu para duas lições específicas, com a aprendizagem medida logo depois.

Então a IA ajuda ou prejudica a aprendizagem?

Bem, ter alguém ajudando você com a lição de casa ajuda ou prejudica sua aprendizagem?

Provavelmente depende bastante do que você e essa outra pessoa estão fazendo.

Se eu tivesse que resumir as implicações de milhares de artigos de pesquisa em algumas recomendações, seriam as seguintes.

- **Preste atenção no que a pessoa que usa IA está aprendendo a fazer.** Concluir com sucesso uma atividade educacional e aprender com essa atividade são duas coisas diferentes.
- **Use a IA para criar oportunidades adicionais de praticar, receber [[feedback|feedback]], explorar ideias e aplicar o que está aprendendo.** Tenha cuidado especial ao usá-la para eliminar essas oportunidades.
- **Não presuma que você vai reconhecer quando a IA estiver errada, ou quando estiver se tornando excessivamente dependente dela.** Não somos particularmente bons em nenhuma das duas coisas (veja [[automation-bias|viés de automação]] e [[metacognition|metacognição]]).
- **Reconsidere algumas das nossas práticas educacionais existentes.** A IA está expondo problemas na forma como tradicionalmente ensinamos, avaliamos, motivamos e apoiamos os estudantes.
- **Aprenda mais sobre como as pessoas aprendem.** Entender aprendizagem, motivação, comportamento humano e ensino eficaz provavelmente vai servir por mais tempo do que saber usar qualquer ferramenta de IA específica.

## Quem é você?

- [Sou estudante](#se-você-é-estudante)
- [Sou instrutor ou professor](#se-você-é-instrutor-ou-professor)
- [Sou pai, mãe ou cuidador](#se-você-é-pai-mãe-ou-cuidador)
- [Sou designer instrucional](#se-você-é-designer-instrucional)
- [Ofereço desenvolvimento docente ou profissional](#se-você-oferece-desenvolvimento-docente-ou-profissional)
- [Desenvolvo software educacional ou ferramentas de IA](#se-você-desenvolve-software-educacional-ou-ferramentas-de-ia)
- [Sou administrador educacional ou formulador de políticas](#se-você-é-administrador-educacional-ou-formulador-de-políticas)
- [Faço pesquisa educacional](#se-você-faz-pesquisa-educacional)

Você também pode achar úteis algumas das sugestões para os outros grupos.

## Se você é estudante

**A versão curta.** Algumas das formas mais tentadoras de usar IA para facilitar a escola também podem tornar mais difícil você ter sucesso em cursos posteriores e na sua carreira. Felizmente, existem formas relativamente simples de usar IA que podem de fato ajudá-lo a aprender mais e a aproveitar melhor seu tempo de estudo.

### Quanto você está realmente aprendendo?

Pense na última tarefa que você concluiu com a ajuda de IA.

- Se você tivesse que concluir uma tarefa semelhante amanhã sem IA, quão bem você acha que se sairia?
- Você conseguiria explicar suas respostas a outra pessoa? Conseguiria explicar por que algumas respostas alternativas estariam incorretas?
- Se a IA tivesse lhe dado uma resposta incorreta, qual a probabilidade de você ter percebido?
- Você já se saiu bem em tarefas de casa e depois ficou surpreso com o quão mal se saiu em uma prova sobre o mesmo conteúdo?

Antes de continuar lendo, você pode tentar responder a uma das perguntas daquela tarefa sem olhar suas respostas anteriores.

Como você se saiu?

### "Mas eu entendi tudo o que a IA me explicou."

Você provavelmente entendeu. Infelizmente, entender algo enquanto alguém explica não significa necessariamente que você conseguirá lembrar ou aplicar isso depois.

Você já viu alguém tocar um instrumento musical, praticar um esporte, desenhar ou resolver um problema de matemática e pensou que parecia relativamente fácil, até tentar fazer você mesmo?

Algo semelhante acontece quando você estuda. Reler suas anotações, assistir a vídeos e ler explicações geradas por IA podem todos dar uma *sensação de saber* enganosa.

Os psicólogos estudam isso como parte da [[metacognition|metacognição]] (nossa capacidade de monitorar e regular nosso próprio pensamento e nossa própria aprendizagem).

Em um [[kreijkes-llm-note-taking-reading-comprehension-2026|estudo com estudantes de sete escolas secundárias]], os estudantes aprenderam sobre eventos históricos fazendo anotações, interagindo com um chatbot de IA ou fazendo as duas coisas.

Os estudantes acharam o uso do chatbot mais fácil, mais agradável e mais útil do que fazer anotações.

Três dias depois, os estudantes tiveram pontuações mais altas depois de fazer anotações do que depois de usar apenas o chatbot em **todas as três medidas de aprendizagem**, incluindo [[reading-education|compreensão leitora]].

Infelizmente, o quanto você *sente* que está aprendendo não é necessariamente um bom indicador do quanto você está realmente aprendendo.

### "Por que preciso aprender isso se a IA pode fazer por mim?"

Essa é, na verdade, uma boa pergunta, e uma que seus instrutores deveriam estar preparados para responder.

Certamente há coisas que você provavelmente não precisará passar tanto tempo aprendendo a fazer no futuro.

Porém, suponha que você esteja contratando alguém para preparar seus impostos, projetar uma ponte, diagnosticar uma condição médica ou desenvolver software para o seu negócio.

Você se sentiria confortável em contratar alguém que soubesse pedir à IA para fazer essas coisas, mas não conseguisse dizer se os resultados estavam corretos?

Uma das dificuldades de se tornar [[reducing-over-reliance|excessivamente dependente da IA]] quando você está aprendendo algo pela primeira vez é que você pode estar pulando algumas das experiências que, eventualmente, permitiriam usar a IA de forma eficaz e reconhecer seus erros.

Quanto mais você sabe sobre um assunto, mais útil a IA pode potencialmente ser para você.

### Algumas sugestões para estudar com IA

**1. Tente responder à pergunta você mesmo primeiro.**

Mesmo que você tenha bastante certeza de que vai errar.

Tentar responder a uma pergunta pode ajudá-lo a identificar lacunas no seu entendimento e dar algo específico para procurar quando receber feedback.

Se você não tem absolutamente nenhuma ideia de onde começar, peça um [[worked-examples|exemplo resolvido]] de como resolver um problema semelhante.

**2. Peça que a IA faça perguntas em vez de apenas explicar as coisas para você.**

Uma das estratégias de estudo mais eficazes é a [[retrieval-spacing-interleaving|prática de recuperação]] (testar a si mesmo).

Por exemplo, você pode tentar o seguinte prompt com material que você tem permissão para compartilhar.

> Estou estudando para uma prova de introdução à psicologia. Faça-me uma pergunta de cada vez com base nestes objetivos de aprendizagem. Inclua situações em que eu tenha que aplicar o que aprendi. Espere minha resposta antes de me dar feedback. Se eu errar algo, ajude-me a descobrir por quê. De vez em quando, faça-me uma pergunta diferente sobre algo que eu errei antes.

Você provavelmente vai achar isso mais difícil do que pedir à IA para gerar um guia de estudo para você.

Isso faz parte do motivo de fazer assim.

**3. Use a IA para ajudá-lo a descobrir por que você está errando algo.**

> Foi assim que tentei resolver este problema. Em que ponto comecei a errar? Não resolva o resto do problema para mim ainda.

**4. Distribua seus estudos ao longo de vários dias.**

Peça à IA para ajudá-lo a planejar várias sessões de estudo mais curtas. De vez em quando, volte e pratique material do início do semestre.

Conseguir responder a uma pergunta cinco minutos depois de estudar algo é uma conquista consideravelmente mais fácil do que conseguir respondê-la duas semanas depois.

**5. Peça uma segunda opinião (especialmente quando a IA concorda com você).**

As ferramentas de IA às vezes concordam com os usuários mesmo quando eles estão errados (veja [[ai-sycophancy|sicofância de IA]]).

Confira informações importantes com seu livro-texto, materiais do curso, fontes originais, instrutores, tutores etc.

**6. Descubra quais usos da IA são permitidos em cada tarefa.**

Algo que é incentivado em um curso pode ser considerado cola em outro. Mesmo dentro do mesmo curso, o uso apropriado da IA pode variar de uma tarefa para outra.

E se você está usando IA porque está sobrecarregado, confuso, atrasado no trabalho ou preocupado em reprovar, considere avisar seu instrutor de que está tendo dificuldades. Você pode ter consideravelmente mais opções de [[help-seeking|buscar ajuda]] do que imagina.

### Algo para experimentar esta semana

Antes da sua próxima prova, preveja que nota você vai tirar. Depois, faça uma prova de prática sem olhar suas anotações ou receber ajuda de IA.

Compare suas pontuações prevista e real.

Você pode aprender algo consideravelmente mais útil sobre como se preparar para a prova do que aprenderia gastando esse mesmo tempo relendo suas anotações.

**Ver também**

- [[study-with-ai|Como devo usar a IA para estudar e aprender de forma eficaz?]]
- [[prepare-students-ai-careers|Como me preparo para uma carreira que envolva IA?]]
- [[verify-ai-output|Como posso verificar informações geradas por IA?]]
- [[cognitive-offloading|Descarregamento cognitivo]]
- [[help-seeking|Busca de ajuda]]

## Se você é instrutor ou professor

**A versão curta.** Se há uma coisa que eu recomendaria fazer em resposta à IA, seria reconsiderar o que os estudantes realmente precisam fazer para ter sucesso no seu curso. Até que ponto isso corresponde ao que você quer que eles aprendam?

### Um pequeno experimento mental

Imagine um estudante que faz o seguinte.

- Não assiste às suas aulas nem aos seus [[video-education|vídeos instrucionais]].
- Não lê as leituras atribuídas.
- Usa IA para concluir a maior parte das tarefas de casa, trabalhos e posts de discussão.
- Memoriza informação suficiente para passar nos quizzes ou provas restantes.
- Termina o semestre com relativamente pouco conhecimento ou habilidade adicional.

Que nota esse estudante poderia potencialmente receber no seu curso?

Um A? Um B? Um C?

Agora imagine outro estudante que faz todas as leituras, frequenta as aulas, luta com as tarefas, comete erros, recebe feedback e melhora substancialmente seu entendimento e suas habilidades ao longo do semestre.

Esse estudante poderia potencialmente receber uma nota mais baixa que o primeiro?

Se sim, você pode querer reconsiderar alguns aspectos do desenho do seu curso e das suas práticas de avaliação.

Aliás, alguma versão desse problema existia muito antes do ChatGPT.

### "Meu maior problema com a IA é que os estudantes estão usando-a para colar."

Essa é certamente uma preocupação legítima.

Porém, imagine que amanhã alguém invente um [[ai-detection|detector de IA]] completamente preciso que funcione com toda ferramenta de IA atual e futura.

Que porcentagem dos seus estudantes agora faria o seguinte?

- Ler as leituras atribuídas?
- Começar a trabalhar nas tarefas mais cedo?
- Estudar de forma mais eficaz?
- Buscar ajuda quando encontram dificuldades?
- Aplicar o feedback que você dá?
- Lembrar e usar o que aprenderam seis meses depois de concluir seu curso?

Eliminar uma forma de evitar a aprendizagem não resulta necessariamente em estudantes se engajando nas atividades que os ajudariam a aprender.

E, claro, atualmente não temos nada parecido com um detector de IA completamente preciso. Os detectores existentes podem identificar erroneamente escrita humana, falhar em identificar escrita gerada por IA e afetar desproporcionalmente alguns grupos de estudantes. Eu recomendaria não usar as pontuações de detectores para estabelecer que um estudante colou.

Veja [[should-we-use-ai-detectors|Devemos usar detectores de IA?]].

### Reconsidere o que suas tarefas estão avaliando

Suponha que um dos seus objetivos de aprendizagem seja que os estudantes consigam avaliar a credibilidade da informação.

Você exige que os estudantes escrevam um trabalho de pesquisa incorporando cinco fontes acadêmicas.

Anteriormente, no processo de conclusão dessa tarefa, os estudantes podiam ter que fazer todas as coisas a seguir.

1. Identificar uma pergunta pesquisável.
2. Buscar informação relevante.
3. Ler e comparar várias fontes.
4. Avaliar a credibilidade dessas fontes.
5. Conciliar achados conflitantes.
6. Desenvolver e comunicar um argumento baseado em evidências.

A IA agora pode potencialmente concluir todas essas seis etapas.

Mesmo que o trabalho resultante seja excelente, o quanto você pode inferir sobre a capacidade do estudante de fazer qualquer uma dessas coisas?

Esta é uma questão de [[assessment-validity|validade da avaliação]].

Você pode considerar incorporar algumas das atividades a seguir à tarefa.

| Em vez de depender inteiramente de… | Você também pode pedir aos estudantes que… |
| --- | --- |
| Uma bibliografia | Expliquem por que incluíram uma fonte e rejeitaram outra. |
| Uma [[meta-analysis-systematic-review|revisão de literatura]] | Conciliem dois achados de pesquisa aparentemente contraditórios. |
| Um problema de matemática resolvido | Diagnostiquem um erro na solução de outra pessoa. |
| Um relatório de laboratório | Expliquem um resultado inesperado e proponham um experimento de seguimento. |
| Um programa de computador | Modifiquem o programa em resposta a um novo requisito. |
| Um post de discussão | Respondam a uma objeção específica de um colega e reconsiderem sua posição original. |
| Um trabalho final | Expliquem duas revisões substantivas que fizeram e por quê. |

Claro, a IA também pode potencialmente ajudar os estudantes a concluir essas atividades adicionais.

É por isso que eu não gastaria muito tempo tentando criar tarefas totalmente à prova de IA. Em vez disso, tente coletar vários tipos diferentes de evidência da aprendizagem dos estudantes, incluindo oportunidades para que eles demonstrem seu entendimento em condições apropriadas à habilidade que você está avaliando.

Para um [[asynchronous-online-courses-ai|curso online assíncrono]], isso pode incluir breves conferências individuais, explicações gravadas acessíveis, casos interativos ou oportunidades periódicas de aplicar material aprendido anteriormente a situações desconhecidas.

Veja [[redesign-assessment-ai-era|Redesenhar a avaliação para a era da IA]].

### Reconsidere por que seus estudantes estão usando IA

Se um estudante está usando IA para concluir suas tarefas por ele, o que está causando esse comportamento?

Talvez o estudante…

- Veja pouca relevância na tarefa.
- Acredite que todo mundo está usando IA.
- Deixou para a última hora.
- Não acredite que é capaz de concluir a tarefa com sucesso.
- Tenha dois empregos e cuide de familiares.
- Não saiba como estudar ou começar.
- Esteja mais preocupado em perder pontos do que em aprender.
- Tenha descoberto que consegue uma nota melhor pedindo à IA que conclua a tarefa.

A mesma intervenção funcionaria igualmente bem para todos esses oito estudantes?

Provavelmente não.

Várias teorias psicológicas bem estabelecidas podem nos ajudar a pensar nessas questões.

| Teoria ou quadro | Perguntas que você pode fazer sobre seu curso |
| --- | --- |
| [[self-determination-theory|Teoria da Autodeterminação]] | Os estudantes têm escolhas significativas? Oportunidades de experimentar sucesso? Conexões com outras pessoas? |
| [[theory-of-planned-behavior|Teoria do Comportamento Planejado]] | O que os estudantes acreditam sobre usar IA? O que eles acham que seus colegas estão fazendo? Quão capazes se sentem de concluir o trabalho sozinhos? |
| [[self-efficacy|Autoeficácia]] | Os estudantes têm evidência suficiente de que podem ter sucesso por meio dos próprios esforços? |
| [[self-regulated-learning|Aprendizagem Autorregulada]] | Os estudantes aprenderam a planejar, monitorar seu entendimento, buscar ajuda e ajustar suas estratégias de aprendizagem? |
| [[belonging|Pertencimento Social]] | Os estudantes se sentem confortáveis em admitir que estão tendo dificuldades? |

Essas teorias sugerem consideravelmente mais possibilidades de lidar com o [[ai-misuse-learning-harm|uso indevido de IA]] do que simplesmente acrescentar outro parágrafo ao seu plano de ensino.

Por exemplo, se a procrastinação está contribuindo para o uso indevido de IA, você pode pedir aos estudantes que concluam os primeiros cinco minutos de uma tarefa importante durante a aula ou como parte de uma atividade online anterior.

Se os estudantes duvidam da própria capacidade de ter sucesso, forneça exemplos das dificuldades e da melhoria de estudantes anteriores, oportunidades de prática de baixo risco e feedback que possam realmente usar antes de receber uma nota final.

### "Mas os estudantes vão usar IA em suas carreiras. Não deveríamos deixá-los usar agora?"

Muitas vezes, sim.

Porém, considere a diferença entre o que um contador experiente e um estudante iniciante de contabilidade podem aprender ao usar IA para preparar uma demonstração financeira.

O contador pode economizar tempo concluindo algo que já aprendeu a fazer. O estudante pode economizar tempo evitando a atividade por meio da qual teria aprendido a fazê-lo.

Você pode distinguir três objetivos instrucionais diferentes.

- **Aprender a executar uma habilidade de forma independente.** Peça aos estudantes que pratiquem e demonstrem a habilidade eles mesmos, com apoio instrucional apropriado.
- **Aprender a executar uma habilidade com IA.** Ensine os estudantes a usar a IA de forma eficaz e a reconhecer e corrigir seus erros.
- **Aprender quando e se usar IA.** Peça aos estudantes que comparem alternativas e justifiquem suas decisões.

Os três poderiam potencialmente ser objetivos de aprendizagem no mesmo curso.

### Torne suas políticas de IA mais específicas

Em vez de simplesmente dizer aos estudantes que a IA é permitida ou proibida, forneça alguns exemplos associados à tarefa específica.

Por exemplo, para um trabalho de pesquisa, você pode dar aos estudantes estas diretrizes.

- **Incentivado.** Peça à IA que sugira possíveis contra-argumentos à sua própria tese.
- **Permitido com divulgação.** Receba feedback sobre a organização do seu rascunho e explique quais sugestões você incorporou.
- **Não permitido.** Entregar uma análise gerada por IA de fontes que você não leu.

Explique por que você fez essas distinções em termos do que os estudantes estão aprendendo a fazer. Veja [[course-ai-policy|Desenvolver uma política de IA para o curso]].

### E quanto a usar IA você mesmo?

Há alguns achados promissores aqui também.

Em um [[roy-chatgpt-lesson-preparation-nfer-2024|estudo randomizado com 68 escolas secundárias na Inglaterra]], professores de ciências que usaram ChatGPT gastaram aproximadamente 56 minutos por semana preparando aulas e recursos para as turmas estudadas, em comparação com 82 minutos do grupo de comparação. Avaliadores independentes não encontraram diferença significativa na qualidade dos materiais.

Algumas coisas que você pode tentar usar a IA para fazer incluem as seguintes.

- Gerar exemplos e não exemplos de um conceito difícil.
- Identificar possíveis concepções errôneas ou aspectos confusos de uma tarefa.
- Desenvolver problemas de prática adicionais com feedback.
- Criar casos e cenários relevantes para os interesses e as metas de carreira dos estudantes.
- Sugerir formas alternativas de explicar algo com que os estudantes estão lutando.
- Identificar possíveis problemas de alinhamento entre seus objetivos de aprendizagem, atividades e avaliações.

Eu seria consideravelmente mais cauteloso ao delegar [[ai-grading-fairness-reliability|correção]], [[ai-feedback-at-scale|feedback consequente]] e decisões sobre estudantes individuais à IA. Revise você mesmo os materiais gerados e proteja a [[privacy|privacidade dos estudantes]].

Você também pode considerar o que faria com qualquer tempo que economizar. Por exemplo, poderia passar um pouco mais desse tempo interagindo com estudantes que, de outra forma, receberiam relativamente pouca atenção individual?

### Algo para experimentar antes do próximo semestre

Escolha uma tarefa importante no seu curso. Conclua-a você mesmo usando IA, em condições semelhantes às disponíveis para seus estudantes.

Depois, faça a si mesmo as seguintes perguntas.

1. O que eu precisava saber para concluir esta tarefa?
2. Com o que eu poderia me safar sabendo absolutamente nada?
3. Quais dessas coisas eu realmente quero que meus estudantes aprendam?
4. Que mudanças eu poderia fazer para dar aos estudantes mais prática e me fornecer melhor evidência da aprendizagem deles?

**Ver também**

- [[reducing-over-reliance|Como evito que os estudantes dependam excessivamente da IA?]]
- [[reduce-ai-cheating|Como posso reduzir a cola com IA?]]
- [[incorporating-ai-literacy|Como incorporo o letramento em IA aos meus cursos?]]
- [[asynchronous-online-courses-ai|IA em cursos online assíncronos]]
- [[what-not-to-do-ai-education|O que os educadores devem evitar fazer com a IA?]]

## Se você é pai, mãe ou cuidador

**A versão curta.** Preste pelo menos tanta atenção ao que seu filho está se tornando capaz de fazer quanto às notas dele e ao fato de ele ter concluído a lição de casa.

### Quando você deveria se preocupar?

Suponha que seu filho costumava passar uma hora fazendo a lição de matemática, muitas vezes ficava travado e ocasionalmente pedia ajuda a você.

Agora ele conclui a lição em 15 minutos, acerta quase tudo e raramente pede ajuda.

Você consideraria isso uma boa notícia?

Certamente poderia ser. Ele pode ter desenvolvido um entendimento muito melhor do conteúdo.

Também pode significar que outra pessoa ou algo mais está fazendo cada vez mais o trabalho por ele.

Em um [[generative-ai-guardrails-harm-learning|grande experimento com estudantes de matemática do ensino médio]], estudantes com acesso a um chatbot de IA de uso geral tiveram desempenho 48% melhor nos problemas de prática, mas depois tiveram desempenho 17% pior em uma prova sem IA do que os estudantes que praticaram sem ela.

### "Meu filho não deveria precisar de ajuda com a lição de casa."

Na verdade, aprender [[help-seeking|como e quando buscar ajuda]] é uma habilidade importante em si mesma.

Considere algumas das diferentes formas de ajudar uma criança a aprender a andar de bicicleta.

Você poderia segurar a bicicleta enquanto ela aprende a se equilibrar, demonstrar como usar os freios ou ajudá-la a se levantar depois de cair.

Você também poderia colocá-la em um reboque de bicicleta e puxá-la pelo bairro.

Você provavelmente vai chegar consideravelmente mais longe com a segunda abordagem.

A mesma questão se aplica à ajuda com a lição de casa vinda de pais, tutores, irmãos e IA.

### Algumas coisas que você pode tentar

- De vez em quando, peça ao seu filho que lhe ensine algo que ele aprendeu recentemente.
- Pergunte o que ele achou difícil no início e o que o ajudou a entender.
- Peça que ele mostre um exemplo de algo em que a IA errou.
- Incentive-o a tentar um problema antes de pedir ajuda, quando for apropriado.
- Se ele estiver com dificuldades, ajude-o a formular uma pergunta específica para o professor.
- Pergunte ao professor quais usos da IA são apropriados para as atividades que ele está concluindo.
- Descubra que informação uma ferramenta de IA coleta, para que idades ela se destina e que supervisão ou permissão é necessária.

Você não precisa necessariamente saber a resposta para ser útil.

Por exemplo, com uma ferramenta adequada à idade e aprovada, você pode fazer a seguinte pergunta.

> Meu filho está tendo dificuldade para entender por que 1/4 é menor que 1/3. Sugira uma atividade que possamos fazer juntos usando coisas que temos em casa. Inclua algumas perguntas que eu possa fazer para descobrir o que ele está pensando.

Você pode acabar dobrando duas folhas de papel idênticas, uma em terços e a outra em quartos. Peça ao seu filho que preveja qual pedaço será maior antes de você colocar um sobre o outro.

Aliás, pedir a uma criança que explique o que está pensando pode ser consideravelmente mais informativo do que simplesmente descobrir se ela acertou a resposta.

### E se meu filho for acusado de usar IA para colar?

Pergunte que evidência está disponível, o que diziam as instruções da tarefa e se seu filho tem oportunidade de explicar o próprio trabalho.

A [[should-we-use-ai-detectors|pontuação de um detector de IA]] sozinha não pode estabelecer que um estudante colou.

E se seu filho está se tornando excessivamente dependente da IA, tente descobrir por quê. [[anxiety-and-stress|Ansiedade]], dificuldades com o conteúdo, falta de confiança, pressões de tempo e incerteza sobre as expectativas podem exigir tipos diferentes de apoio.

**Ver também**

- [[parents-and-families|Pais, mães e famílias]]
- [[ai-guidance-children-under-13|Orientação sobre o uso de IA para crianças menores de 13 anos]]
- [[ai-anxiety-wellbeing|Ansiedade e bem-estar com IA]]

## Se você é designer instrucional

**A versão curta.** Ao incorporar a IA a uma atividade de aprendizagem, identifique exatamente quais atividades intelectuais você está transferindo para a IA e quais está deixando para o aprendiz.

### Quem está fazendo a aprendizagem?

Suponha que você tenha desenvolvido uma lição online em que os estudantes antes tinham que fazer o seguinte.

- Ler vários artigos.
- Identificar as ideias mais importantes.
- Comparar explicações diferentes.
- Organizar essas ideias em um mapa conceitual.
- Explicar as relações entre os conceitos.

Você decide tornar a lição mais envolvente e acessível incorporando uma ferramenta de IA que resume os artigos, identifica as ideias principais, gera um mapa conceitual e explica as relações entre os conceitos.

Os estudantes adoram. Eles concluem a atividade na metade do tempo.

O que aconteceu com os objetivos de aprendizagem?

Você pode ter acabado de automatizar com sucesso a maior parte da atividade de aprendizagem.

### "Mas estamos reduzindo a carga cognitiva."

Reduzir a [[cognitive-load-theory|carga cognitiva]] certamente pode ser útil, particularmente para estudantes que não estão familiarizados com um assunto.

Porém, as implicações instrucionais dependem bastante de *quais* atividades cognitivas você está eliminando.

Por exemplo, considere dois usos da IA em um curso de história.

- A IA ajuda um estudante a navegar por uma coleção mal organizada de documentos históricos.
- A IA identifica as perspectivas conflitantes nesses documentos e desenvolve uma interpretação de por que elas diferem.

Se o objetivo de aprendizagem envolve interpretar relatos históricos conflitantes, há uma diferença bastante importante entre esses dois usos.

O mesmo resumo gerado por IA pode ser extremamente útil para um objetivo de aprendizagem e contraproducente para outro.

Veja [[cognitive-offloading|Descarregamento cognitivo]] e [[worked-examples|Exemplos resolvidos]].

### Reconsidere o que constitui uma atividade de aprendizagem interativa

Um quadro que acho particularmente útil para pensar em atividades instrucionais potencializadas por IA é o [[icap-framework|quadro ICAP]] de Michelene Chi.

Considere quatro formas diferentes de incorporar uma explicação gerada por IA a uma lição.

| Tipo de engajamento | Exemplo |
| --- | --- |
| Passivo | Ler uma explicação gerada por IA. |
| Ativo | Destacar partes importantes da explicação. |
| Construtivo | Desenvolver uma explicação alternativa ou identificar um pressuposto não declarado. |
| Interativo | Trabalhar com outro estudante para resolver uma discordância sobre a explicação, construindo sobre o raciocínio um do outro. |

Simplesmente interagir com um chatbot não constitui necessariamente engajamento interativo no sentido pretendido por esse quadro. Um estudante pode ter uma conversa extensa com uma ferramenta de IA contribuindo com muito pouco pensamento original.

### Desenhe para diminuir a dependência do apoio instrucional

Há uma longa história de pesquisa sobre [[scaffolding|andaime]], [[worked-examples|exemplos resolvidos]], aprendizagem cognitiva (cognitive apprenticeship) e prática guiada que é particularmente relevante para desenhar atividades de aprendizagem apoiadas por IA.

Por exemplo, você pode desenhar uma sequência em que os estudantes fazem o seguinte.

1. Estudam um exemplo de alguém resolvendo um problema e explicando suas decisões.
2. Concluem um problema parcialmente resolvido.
3. Resolvem um problema com dicas disponíveis.
4. Resolvem um problema semelhante de forma independente.
5. Aplicam o que aprenderam em uma situação desconhecida.
6. Avaliam uma solução gerada por IA que contém um erro plausível.

A IA pode ser útil para desenvolver e apoiar cada uma dessas atividades.

A quantidade e o tipo de assistência de que os estudantes precisam variam consideravelmente com seu [[prior-knowledge|conhecimento prévio]]. Exigir que um novato completo lute indefinidamente antes de receber qualquer explicação pode ser tão contraproducente quanto fornecer imediatamente todas as respostas.

### Reconsidere o que você quer dizer com acessibilidade

A IA pode fornecer assistência muito útil com transcrição, tradução, representações alternativas, organização, leitura e comunicação.

Tenha cuidado ao presumir que uma acomodação interfere na aprendizagem simplesmente porque torna algo mais fácil.

Por exemplo, se um estudante usa [[speech-and-voice-technologies|texto para fala]] para acessar um livro de [[biology-education|biologia]], e seu objetivo é entender a respiração celular, que propósito educacional seria servido ao tornar mais difícil para esse estudante acessar o texto?

A resposta pode ser diferente em uma atividade desenhada especificamente para avaliar fluência de leitura independente.

Veja [[ai-disabled-neurodivergent-learners|Como a IA pode apoiar estudantes com deficiência e neurodivergentes?]].

### Algo para experimentar no seu próximo projeto de desenho

Acrescente duas colunas ao seu documento de alinhamento de curso ou storyboard existente.

| Objetivo de aprendizagem | O que o aprendiz realmente faz? | O que a IA faz? |
| --- | --- | --- |
| Avaliar explicações concorrentes | Identificar pressupostos e pesar evidências | Fornecer explicações alternativas para avaliar |
| Diagnosticar um erro | Localizar e explicar o erro | Gerar exemplos contendo erros comuns |
| Comunicar-se com um cliente | Fazer perguntas e responder a preocupações | Simular um cliente com necessidades específicas |
| Desenvolver um argumento | Selecionar evidências e defender uma posição | Levantar objeções e identificar possíveis fraquezas |

Se a maioria dos verbos nos seus objetivos de aprendizagem migrou para a coluna da IA, você pode querer revisitar seu desenho.

**Ver também**

- [[designing-ai-into-learning|Projetar IA na aprendizagem]]
- [[learning-design|Design de aprendizagem]]
- [[transfer-of-learning|Transferência de aprendizagem]]
- [[universal-design-for-learning|Desenho universal para a aprendizagem]]

## Se você oferece desenvolvimento docente ou profissional

**A versão curta.** Considere gastar menos do seu tempo de desenvolvimento profissional demonstrando o que a IA pode fazer e mais tempo ajudando educadores a reconsiderar o que eles pedem aos estudantes.

### Quão eficaz foi seu último workshop sobre IA?

Que porcentagem dos participantes depois fez alguma das seguintes coisas?

- Modificou uma tarefa ou avaliação.
- Mudou a forma como fornecia feedback.
- Incorporou uma atividade de [[ai-literacy|letramento em IA]] a um curso.
- Mudou a forma como lidava com suspeitas de má conduta acadêmica.
- Coletou melhor evidência da aprendizagem dos estudantes.

Como você saberia?

Às vezes fazemos as mesmas suposições sobre a aprendizagem docente que estamos incentivando os docentes a reconsiderar sobre a aprendizagem dos estudantes.

Fazemos uma apresentação, demonstramos algumas ferramentas interessantes, compartilhamos uma lista de recursos e perguntamos aos participantes o quão útil acharam a experiência.

Depois esperamos que eles apliquem o que aprenderam.

### "O corpo docente precisa ficar mais confortável usando IA."

Alguns certamente precisam.

Outros podem precisar ficar um pouco menos confortáveis com algumas das formas como já a estão usando.

Em um [[ai-literacy-assessment-misalignment|estudo com 288 professores]], pesquisadores compararam o letramento em IA autorrelatado pelos professores com o desempenho deles em uma avaliação de letramento em IA.

Entre os participantes, 43 se avaliavam consistentemente como relativamente altos enquanto tinham desempenho pior na avaliação. Outros 59 mostraram o padrão oposto. No geral, as relações entre competência percebida e competência demonstrada eram fracas. Este estudo estava disponível como pré-publicação e envolvia professores da educação básica, então eu seria cauteloso ao generalizar os números exatos para o corpo docente do [[higher-ed|ensino superior]].

Aumentar a confiança no uso da IA e aumentar a competência no uso da IA são objetivos de desenvolvimento profissional diferentes.

### Algumas alternativas ao workshop tradicional de ferramentas de IA

**1. Peça aos participantes que tentem concluir as próprias tarefas usando IA.**

Peça que eles identifiquem o que os estudantes poderiam evitar aprender e ainda assim concluir a tarefa com sucesso.

Depois, dê a eles tempo para redesenhar a tarefa.

**2. Peça aos participantes que avaliem alguns exemplos reais.**

Aqui estão algumas possibilidades, usando exemplos fictícios ou devidamente anonimizados quando necessário.

- Três trabalhos de estudantes, alguns escritos com assistência de IA.
- Várias questões de múltipla escolha geradas por IA contendo diferentes tipos de problemas.
- Feedback gerado por IA sobre uma resposta de estudante intencionalmente falha.
- Um caso de [[academic-integrity|integridade acadêmica]] de estudante envolvendo evidência ambígua.
- Um plano de aula gerado por IA que parece impressionante mas oferece poucas oportunidades de prática aos estudantes.

Peça aos participantes que tomem decisões individualmente antes de discuti-las com colegas.

**3. Incorpore previsão e feedback aos seus workshops.**

Antes de apresentar achados de pesquisa, peça aos participantes que os prevejam.

Por exemplo, em um [[generative-ai-guardrails-harm-learning|experimento de matemática no ensino médio]], estudantes praticaram com um chatbot de uso geral, um tutor de IA desenhado especialmente ou nenhuma IA. Qual grupo os participantes esperariam que tivesse o melhor desempenho em uma prova sem IA? Quão confiantes estão de que conseguem identificar escrita gerada por IA?

As pessoas podem estar mais inclinadas a reconsiderar uma crença quando primeiro têm a oportunidade de reconhecer que a têm.

Veja [[refutation-text|Texto de refutação]] e [[misconceptions|Concepções errôneas]].

**4. Desenvolva comunidades de aprendizagem [[discipline-specific-aied|específicas da disciplina]].**

Um professor de inglês, um professor de soldagem, um professor de enfermagem e um professor de cálculo podem ter preocupações consideravelmente diferentes sobre IA.

Dê aos participantes oportunidades de trabalhar com colegas em problemas particulares associados ao ensino de suas disciplinas.

**5. Faça acompanhamento depois do workshop.**

Por exemplo, você pode organizar um programa de três sessões.

| Sessão | Atividade |
| --- | --- |
| Antes do semestre | Redesenhar uma tarefa existente com colegas. |
| Durante o semestre | Examinar o trabalho dos estudantes, suas perguntas e dificuldades inesperadas. |
| Depois do semestre | Avaliar os resultados, revisar a tarefa e compartilhar exemplos. |

### Algo para reconsiderar

Suponha que toda ferramenta de IA que você demonstrou nos seus workshops no ano passado desaparecesse amanhã.

Quanto do que os participantes aprenderam ainda seria útil para eles?

Conhecimento de [[assessment|desenho de avaliação]], [[motivation|motivação dos estudantes]], [[feedback|feedback]], [[learning-theories|ciência da aprendizagem]], [[accessibility|acessibilidade]], [[verify-ai-output|verificação]] e [[ethics|tomada de decisão ética]] provavelmente sobreviveria a bastantes mudanças na tecnologia.

Eu transformaria esses em temas recorrentes ao longo de um programa de desenvolvimento profissional em IA.

**Ver também**

- [[faculty-development-ai|Como desenho um desenvolvimento docente em IA que realmente muda a prática?]]
- [[faculty-ai-competencies|Competências de IA do corpo docente]]
- [[educational-development|Desenvolvimento educacional]]

## Se você desenvolve software educacional ou ferramentas de IA

**A versão curta.** Uma das características mais importantes de uma ferramenta de IA educacional pode ser o que ela ajuda o aprendiz a se tornar capaz de fazer sem essa ferramenta.

### Seu produto passaria neste teste?

Suponha que os estudantes usem seu aplicativo educacional durante um semestre inteiro.

As pontuações deles dentro do aplicativo melhoram. Eles concluem mais atividades. Relatam que o acham útil. Os professores relatam que ele economiza tempo.

Então alguém avalia de forma independente a capacidade dos estudantes de aplicar o que aprenderam a problemas desconhecidos.

Não há diferença entre os estudantes que usaram seu aplicativo e os estudantes que não usaram.

Você ainda consideraria seu produto bem-sucedido?

Possivelmente, dependendo do seu propósito e dos custos. Mas se você está afirmando que ele melhora a aprendizagem, você tem um problema.

### "Quando a IA subjacente ficar suficientemente inteligente, teremos um tutor excelente."

Imagine contratar um tutor de cálculo que consegue fazer o seguinte.

- Resolver corretamente todos os problemas do seu livro-texto.
- Gerar instantaneamente uma explicação de cada solução.
- Dar aos estudantes respostas completas sempre que eles as pedirem.

O tutor raramente descobre o que os estudantes estão pensando, não percebe quando eles estão se tornando cada vez mais dependentes de assistência e não tem ideia do que os estudantes lembram de uma sessão para outra.

Você consideraria essa pessoa um tutor excelente?

Ser conhecedor de um assunto e saber como ajudar outra pessoa a aprender esse assunto são competências diferentes.

Essa distinção tem uma longa história na pesquisa educacional (veja [[tpack|conhecimento pedagógico do conteúdo e TPACK]]).

### Toda decisão de interface é potencialmente uma decisão instrucional

Considere algumas das alternativas disponíveis quando um estudante encontra um problema difícil.

| Recurso | Alternativa que vale a pena investigar |
| --- | --- |
| Mostrar resposta | Mostrar um exemplo resolvido relacionado |
| Gerar explicação | Perguntar ao estudante o que ele acha que está acontecendo primeiro |
| Reescrever meu ensaio | Identificar uma área que precisa de esclarecimento |
| Dê-me outra dica | Pedir ao estudante que aplique a dica anterior |
| Parabéns! | Explicar qual parte do raciocínio foi eficaz |
| Continuar para a próxima lição | Agendar uma oportunidade posterior de recuperar e aplicar o conceito |
| Exibir uma pontuação de domínio | Mostrar o que o estudante consegue fazer de forma independente e com assistência |

Essas são hipóteses de desenho que valem a pena testar. Alguns estudantes precisarão de instrução mais explícita, e transformar cada interação em uma série interminável de [[socratic-method|perguntas socráticas]] pode ser frustrante e ineficaz.

### Considere desenvolver ferramentas de IA para as pessoas que ajudam os estudantes a aprender

Um dos exemplos mais interessantes é o [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Em vez de substituir tutores humanos por IA, pesquisadores desenvolveram uma ferramenta de IA que fornecia sugestões a tutores humanos durante as sessões de tutoria.

Em um experimento randomizado, os estudantes cujos tutores tinham acesso à ferramenta tinham **4 pontos percentuais mais probabilidade de demonstrar domínio** do tópico em um ticket de saída. Entre estudantes que trabalhavam com tutores com avaliações mais baixas, a diferença foi de 9 pontos percentuais.

Isso sugere algumas alternativas interessantes a desenvolver mais um chatbot de uso geral para estudantes.

Por exemplo, e se a IA ajudasse um instrutor ou tutor a fazer qualquer uma das seguintes coisas?

- Identificar a concepção errônea subjacente de um estudante.
- Criar uma pergunta de acompanhamento útil.
- Reconhecer que vários estudantes estão tendo a mesma dificuldade.
- Desenvolver uma representação diferente de um conceito difícil.
- Perceber quais estudantes não estão tendo oportunidades de participar.

### Reconsidere o que a personalização significa

Dar a cada estudante uma explicação um pouco diferente do mesmo material é uma forma relativamente limitada de [[personalized-learning|personalização]].

Suponha que dois estudantes respondam incorretamente à mesma pergunta de matemática.

Um não entende frações. O outro entende frações perfeitamente bem, mas interpretou mal o enunciado da pergunta.

Eles provavelmente precisam de intervenções instrucionais diferentes.

Um [[adaptive-learning|sistema adaptativo]] genuinamente útil deveria ajudar a identificar essas diferenças, reconhecer a incerteza sobre seu diagnóstico e dar aos estudantes e instrutores oportunidades de corrigir seus pressupostos.

### O que você deveria estar medindo?

Além de [[usability-research|usabilidade]], engajamento, conclusão e satisfação, considere medir o seguinte.

- Desempenho em avaliações desenvolvidas de forma independente.
- Retenção várias semanas ou meses depois.
- [[transfer-of-learning|Transferência para problemas e situações desconhecidos]].
- Mudanças na quantidade de assistência de que os estudantes precisam.
- A capacidade dos estudantes de reconhecer os próprios erros.
- Diferenças nos resultados entre estudantes com diferentes níveis de conhecimento prévio, proficiência linguística e necessidades de [[accessibility|acessibilidade]].
- Trabalho adicional que o sistema cria para os instrutores.
- O que acontece quando o sistema fornece orientação incorreta ou inadequada.

E dê ao corpo docente e aos estudantes controle significativo sobre como o sistema opera e o que acontece com seus dados.

**Ver também**

- [[designing-educational-ai-software|Melhores práticas para desenhar software educacional com IA]]
- [[developing-ai-tutor|Desenvolver um tutor de IA]]
- [[what-personalized-learning-means|O que a aprendizagem personalizada significa?]]
- [[checking-whether-educational-ai-works|Verificar se a IA educacional funciona]]
- [[pedagogical-safety|Segurança pedagógica]]

## Se você é administrador educacional ou formulador de políticas

**A versão curta.** Antes de gastar uma quantia substancial de dinheiro em IA, identifique o problema educacional que você está tentando resolver e como vai determinar se o resolveu. Inclua a possibilidade de que algo diferente de IA seria um investimento melhor.

### Suponha que você tivesse mais \$100.000 para gastar em melhorar o sucesso dos estudantes.

Em qual das seguintes opções você investiria?

- Um assistente de IA para todo o campus.
- Tutores humanos adicionais.
- Um assistente de IA para os tutores existentes.
- Um serviço de detecção de IA.
- Tempo liberado do corpo docente para redesenhar cursos com grandes matrículas.
- Aconselhamento acadêmico adicional.
- Um programa de desenvolvimento docente.
- Assistência financeira emergencial para estudantes.

Que informação você precisaria para tomar essa decisão?

Agora considere como sua instituição está atualmente tomando decisões sobre a compra de produtos de IA.

As alternativas estão sendo comparadas entre si?

### "Precisamos de uma estratégia de IA."

Você provavelmente precisa.

Você também pode querer considerar se suas estratégias existentes para melhorar a aprendizagem dos estudantes, a retenção, a acessibilidade, a preparação para o trabalho e a efetividade do corpo docente abordam adequadamente as oportunidades e os problemas associados à IA.

Por exemplo, se os estudantes não estão aproveitando os serviços de tutoria existentes, disponibilizar um tutor de IA 24 horas por dia pode ajudar com dificuldades de horário.

Pode fazer consideravelmente menos por estudantes que não reconhecem que estão com dificuldades, sentem vergonha de pedir ajuda ou não sabem como formular uma pergunta útil.

Fornecer acesso a um recurso educacional e fazer com que os estudantes se beneficiem desse recurso são dois problemas diferentes.

Veja [[help-seeking|Busca de ajuda]] e [[student-support-and-success|Apoio e sucesso do estudante]].

### Reconsidere como você está desenvolvendo políticas de IA

Aqui está uma forma relativamente simples de avaliar a [[educational-policy-ai|política de IA]] da sua instituição.

Dê a um grupo de estudantes, membros do corpo docente, conselheiros e administradores os mesmos cenários.

Por exemplo, imagine que um estudante faz cada uma das seguintes coisas.

- Usa IA para traduzir as instruções de uma tarefa.
- Usa IA para gerar um esboço para um trabalho.
- Usa IA para identificar erros gramaticais.
- Usa IA para reescrever vários parágrafos.
- Usa IA para explicar por que seu programa de computador não está funcionando.
- Usa IA para gerar perguntas de prática a partir das próprias anotações.
- Usa uma ferramenta de acessibilidade que incorpora [[generative-ai|IA generativa]].

Peça aos participantes que indiquem se cada atividade é permitida, proibida, exige divulgação ou depende da tarefa específica.

Depois, compare as respostas.

Se as pessoas responsáveis por desenvolver e aplicar a política não conseguem concordar sobre como ela se aplica a situações comuns, você pode reconsiderar o quão razoável é esperar que os estudantes a entendam.

### Seja particularmente cauteloso com decisões automatizadas que afetam estudantes

As ferramentas de IA podem potencialmente ajudar com correção, aconselhamento, identificação de estudantes com dificuldades e alocação de serviços de apoio.

Elas também podem desfavorecer sistematicamente grupos específicos de estudantes.

Por exemplo, em um [[ai-scoring-language-bias-physics|estudo de 116 explicações escritas de conceitos de física]], pesquisadores avaliaram 11 abordagens diferentes de [[automated-assessment|correção automatizada]]. Todas tendiam a subestimar a compreensão conceitual em explicações de menor qualidade linguística.

Curiosamente, problemas semelhantes também foram identificados com corretores humanos.

Uma pontuação geral de acurácia ou concordância pode ocultar diferenças muito consequentes em quem está recebendo uma avaliação imprecisa.

Para qualquer uso consequente de IA, eu gostaria de respostas para algumas perguntas.

- Quem é responsável por revisar as decisões?
- Como um estudante pode questionar ou recorrer de uma decisão?
- Com que frequência o sistema comete erros, e com quem?
- Que informação está sendo coletada e retida?
- O que acontece se os estudantes não puderem ou preferirem não usar o sistema?
- O que acontece se o fornecedor mudar seus termos, modelos ou preços?

### Algumas perguntas para fazer aos fornecedores de IA

1. O que os estudantes realmente aprenderam como resultado do uso do seu produto?
2. Como essa aprendizagem foi medida?
3. O que os estudantes do grupo de comparação estavam fazendo?
4. Quão bem os estudantes se saíram quando não estavam usando seu produto?
5. Quanto eles lembraram várias semanas ou meses depois?
6. Quais estudantes se beneficiaram menos?
7. Alguém independente da sua empresa replicou os achados?
8. De quanto tempo adicional do corpo docente, treinamento, apoio e infraestrutura precisaremos?
9. Teríamos resultados semelhantes usando algo consideravelmente menos caro?
10. Que evidência convenceria você de que seu produto não é apropriado para nossa instituição?

Essa última pergunta pode ser particularmente interessante.

### Algo que vale a pena investir independentemente de quais ferramentas de IA você comprar

Dê ao corpo docente o tempo, a assistência e as oportunidades de trabalhar com colegas e designers instrucionais para melhorar seus cursos e avaliações.

Um investimento na capacidade dos membros do corpo docente de desenhar experiências de aprendizagem eficazes, avaliar evidências e exercer julgamento profissional pode continuar beneficiando os estudantes muito depois de sua assinatura atual de IA expirar.

**Ver também**

- [[institutional-ai-policy|Como escrevemos e implementamos uma política institucional de IA?]]
- [[adopting-ai-options-and-issues|Opções e questões na adoção de IA]]
- [[governance|Governança de IA]]
- [[equity-in-ai-education|Equidade na educação com IA]]
- [[should-we-use-ai-detectors|Devemos usar detectores de IA?]]

## Se você faz pesquisa educacional

**A versão curta.** Poderíamos usar consideravelmente mais pesquisa sobre como as pessoas aprendem, desenvolvem expertise, mudam seu comportamento e interagem entre si em ambientes que envolvem IA. Já há bastantes estudos demonstrando que a IA consegue gerar algo.

### O que alguém estaria justificado a concluir do seu estudo?

Suponha que você descobrisse que os estudantes que usam IA fizeram todas as seguintes coisas.

- Concluíram uma tarefa mais rapidamente.
- Produziram trabalhos de qualidade superior.
- Relataram maior satisfação.
- Relataram que aprenderam mais.
- Receberam notas mais altas no curso.

Você estaria justificado a concluir que a IA melhorou a aprendizagem dos estudantes?

Possivelmente. Mas você também poderia obter todos esses cinco resultados em uma situação em que os estudantes aprenderam menos.

Este é um dos problemas metodológicos mais consequentes na [[research-methods-aied|pesquisa em IA na educação]].

### Reconsidere a variável dependente

Considere as seguintes distinções.

| Se você está interessado em… | Tenha cuidado ao depender exclusivamente de… | Considere também medir… |
| --- | --- | --- |
| Aprendizagem | Qualidade do trabalho assistido por IA | Desempenho independente e retenção tardia |
| [[critical-thinking|Pensamento crítico]] | Uma escala autorrelatada de pensamento crítico | Avaliação de afirmações e evidências desconhecidas |
| Letramento em IA | Confiança no uso de IA | Detecção e correção de erros plausíveis de IA |
| Metacognição | Melhora percebida | Acurácia das previsões sobre o próprio desempenho |
| Engajamento | Cliques, mensagens e tempo na tarefa | Explicações, revisões, perguntas e raciocínio |
| [[ai-feedback-quality|Eficácia do feedback]] | Qualidade do feedback gerado | Como os aprendizes usam o feedback e se saem depois |
| [[creativity|Criatividade]] | Qualidade de um produto gerado | Geração independente de ideias e diversidade de soluções posteriores |
| Desenvolvimento docente | Presença e satisfação | Mudanças nas [[pedagogy|práticas de ensino]] e nas [[student-experience|experiências dos estudantes]] |
| Equidade | Desempenho médio | Diferenças de benefícios, erros e acesso entre grupos |

Veja [[self-report-measures|Medidas autorrelatadas]] e [[assessment-validity|Validade da avaliação]].

### "A IA melhora a aprendizagem?"

Usar livros melhora a aprendizagem?

Trabalhar com outra pessoa melhora a aprendizagem?

Usar a Internet melhora a aprendizagem?

Todas essas são perguntas potencialmente pesquisáveis, embora você possa ter dificuldade para descobrir o que fazer com as respostas.

Um sistema de IA pode funcionar como livro-texto, gabarito, tutor, paciente simulado, editor, colaborador, calculadora, mecanismo de busca, treinador ou alguém que faz sua lição de casa por você.

Às vezes, dentro da mesma conversa.

Precisamos de consideravelmente mais especificidade sobre o que as pessoas estão fazendo com IA, o que elas estariam fazendo de outra forma e o que muda como resultado.

### Preste mais atenção à condição de comparação

Suponha que um tutor de IA forneça aos estudantes prática individualizada, feedback imediato, exemplos resolvidos, dicas e oportunidades de corrigir seus erros.

Os estudantes do grupo de comparação assistem a uma aula expositiva.

Se o grupo da IA tiver melhor desempenho, quanto da diferença é atribuível à IA?

O que aconteceria se você fornecesse ao grupo de comparação as mesmas oportunidades de prática, feedback, exemplos e dicas usando materiais instrucionais convencionais?

Esta é uma variação de um debate de décadas na pesquisa em tecnologia educacional sobre as contribuições relativas da mídia instrucional e dos métodos instrucionais.

A IA complica consideravelmente esse debate, já que pode participar dinamicamente e modificar o próprio método instrucional.

### Considere algumas perspectivas teóricas alternativas

Grande parte da discussão sobre IA envolve um pressuposto implícito de que o conhecimento é algo que pode ser transferido de um sistema de processamento de informação para outro.

Se a aprendizagem consistisse principalmente em receber informação precisa e adequadamente formatada, o problema educacional seria consideravelmente mais simples do que é.

Várias outras perspectivas sugerem perguntas de pesquisa diferentes.

| Perspectiva teórica | Pergunta de pesquisa de exemplo |
| --- | --- |
| [[constructivist|Construtivismo]] | Como a assistência de IA influencia a construção e a revisão das próprias explicações dos aprendizes? |
| [[sociocultural-learning|Aprendizagem sociocultural]] | Como a IA muda a participação, a aprendizagem por ofício, o diálogo e as relações dentro de uma comunidade de aprendizagem? |
| [[distributed-cognition|Cognição distribuída]] | Que capacidades emergem da atividade combinada de pessoas, sistemas de IA e outros recursos? |
| [[embodied-learning|Aprendizagem corporificada]] | O que acontece quando manipulação física, percepção, experimentação e ação são substituídas por explicações baseadas em linguagem? |
| [[situated-learning|Aprendizagem situada]] | Os aprendizes conseguem aplicar o que aprenderam por meio de atividades apoiadas por IA nas situações em que o conhecimento é realmente necessário? |
| [[self-determination-theory|Teoria da Autodeterminação]] | Em que condições a IA apoia ou mina a [[self-determination-theory|autonomia, a competência e as relações]]? |
| [[activity-theory-aied|Teoria da Atividade]] | Como a introdução da IA muda os objetivos, papéis, regras e a divisão do trabalho dentro de uma atividade educacional? |

Por exemplo, imagine tentar ensinar alguém a andar de bicicleta inteiramente por meio de uma conversa com um tutor de IA extremamente conhecedor.

Agora considere quanto do nosso entendimento de conceitos mais abstratos (força, equilíbrio, aceleração, limites, taxas de variação etc.) também pode envolver experiências de agir sobre o mundo e interagir com ele.

Como seria um tutor de IA desenhado a partir de uma perspectiva corporificada ou enativa?

Talvez ele passasse consideravelmente menos tempo gerando explicações e consideravelmente mais tempo fazendo os estudantes manipularem objetos, fazerem previsões, observarem fenômenos, testarem ideias e reconsiderarem suas interpretações.

Essas são possibilidades teóricas e de desenho que eu particularmente gostaria de ver investigadas.

### Algumas perguntas de pesquisa às quais eu gostaria de ver mais atenção dada

- O que acontece quando os estudantes têm acesso à IA ao longo de um programa de graduação inteiro?
- Como estudantes que desenvolvem expertise inicialmente sem IA diferem daqueles que a desenvolvem com ampla assistência de IA?
- Que tipos de conhecimento e experiência são necessários para reconhecer erros gerados por IA?
- Quando o [[cognitive-offloading|descarregamento cognitivo]] libera recursos para pensamento mais sofisticado, e quando ele interfere no desenvolvimento da expertise?
- Como a IA afeta a disposição dos estudantes de persistir, buscar ajuda, tolerar incerteza e revisar suas crenças?
- Como a interação extensa com IA afeta as interações dos estudantes com instrutores e outros estudantes?
- A IA pode ajudar instrutores a se tornarem professores mais eficazes mesmo quando a IA não está mais disponível?
- Que intervenções relativamente baratas e não baseadas em IA produzem resultados educacionais comparáveis ou melhores?
- Como podemos desenhar IA educacional que ajude as pessoas a se tornarem progressivamente menos dependentes da sua assistência?
- Que capacidades educacionais se tornam possíveis por meio da [[human-ai-collaboration|colaboração humano-IA]] sustentada que nenhuma das duas partes conseguiria alcançar de forma independente?

Essa última pergunta é particularmente importante. Medir o desempenho independente é essencial quando estamos interessados no desenvolvimento de capacidades independentes. Isso não captura tudo o que poderíamos legitimamente querer que os estudantes aprendessem sobre trabalhar com outras pessoas e tecnologias.

Precisamos de boas medidas para as duas coisas.

**Ver também**

- [[limitations-in-aied-research|Limitações na pesquisa em IA na educação]]
- [[research-gaps-aied|Lacunas notáveis na literatura de pesquisa]]
- [[evaluating-ai-interventions-methods|Avaliar intervenções de IA]]
- [[reporting-interpreting-aied-research|Melhores práticas para relatar e interpretar pesquisa em IA na educação]]
- [[theories-and-frameworks|Teorias e quadros]]

## Algumas coisas a ter em mente sobre a pesquisa em IA na educação

Ter milhares de artigos de pesquisa sobre um tópico não significa necessariamente que temos tantas peças de evidência independentes e igualmente confiáveis apoiando uma conclusão específica.

Alguns desses artigos são experimentos, alguns são surveys, alguns são revisões de literatura, alguns descrevem o desenvolvimento de novas tecnologias, alguns são artigos teóricos e alguns são pré-publicações que ainda não passaram por revisão por pares.

Além disso, uma quantidade considerável de [[history-of-aied|pesquisa em IA na educação é anterior ao lançamento do ChatGPT]].

Há várias razões para ser cauteloso ao interpretar achados individuais.

- Muitos estudos envolvem números relativamente pequenos de participantes em cursos ou instituições específicos.
- Muitos medem resultados relativamente de curto prazo.
- Alguns dependem fortemente das percepções dos participantes sobre a própria aprendizagem.
- Alguns comparam abordagens instrucionais substancialmente diferentes.
- As ferramentas de IA podem mudar consideravelmente entre o momento em que um estudo é conduzido e o momento em que é publicado.
- Os estudantes que escolhem usar uma tecnologia específica podem já ser diferentes daqueles que não a usam.
- Uma melhoria média pode ocultar diferenças substanciais em quem se beneficia e quem enfrenta dificuldades.

Veja [[limitations-in-aied-research|Limitações na pesquisa em IA na educação]] para mais informações.

Eu seria particularmente cauteloso ao generalizar a partir de uma manchete indicando que a IA melhora ou prejudica a aprendizagem em alguma porcentagem específica.

Porém, também não precisamos esperar mais dez anos para tomar decisões educacionais informadas.

Já temos décadas de pesquisa sobre aprendizagem, memória, motivação, feedback, prática, desenho instrucional, interação humano-computador e desenvolvimento de expertise que podem ajudar a informar essas decisões.

A IA nos dá algumas formas novas e interessantes de aplicar, investigar e, ocasionalmente, reconsiderar essa pesquisa.

## Um pensamento final

Imagine que você pudesse adquirir todos os produtos da educação de outra pessoa.

Você poderia ter todas as tarefas concluídas dela, suas anotações, seus trabalhos de pesquisa, seus programas de computador, seus [[technical-and-professional-writing|relatórios de laboratório]], suas respostas corretas para as questões de prova etc.

Você então teria a educação dela?

Obviamente, faltam algumas coisas bastante importantes.

Agora imagine que você tivesse acesso a alguém que pudesse lhe fornecer explicações adicionais sempre que precisasse, ajudá-lo a praticar coisas com que você estava lutando, desafiar seus pressupostos, apresentar perspectivas alternativas, simular situações que você poderia encontrar na carreira e dar feedback sempre que você tentasse algo novo.

O que você poderia aprender que antes não conseguia?

A IA potencialmente torna os dois cenários disponíveis para consideravelmente mais pessoas.

**Quais dessas experiências estamos desenhando nossos sistemas educacionais para incentivar, recompensar e tornar possíveis?**

## Para onde ir a seguir

Se você gostaria de explorar algumas das pesquisas por trás dessas recomendações, pode começar pelo seguinte.

- [[top-10-findings-ai-education-instructors|Os 10 principais achados da pesquisa em IA na educação]]
- [[addressing-common-misconceptions-ai-education|Concepções errôneas comuns sobre IA na educação]]
- [[does-ai-help-students-learn|A IA ajuda os estudantes a aprender?]]
- [[what-not-to-do-ai-education|O que os educadores devem evitar fazer com a IA?]]
- [[making-ai-better-at-supporting-learning|Como podemos fazer a IA apoiar melhor a aprendizagem?]]
- [[interpreting-and-applying-aied-research|Como interpretar e aplicar a pesquisa em IA na educação]]
