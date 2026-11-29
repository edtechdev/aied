---
title: "Que competências o corpo docente precisa ter em relação à IA?"
created: "2026-08-25T09:20:00-04:00"
updated: "2026-11-29T04:35:00-05:00"
type: faq
connected_faqs: [faculty-development-ai, ai-save-instructor-time, top-10-findings-ai-education-instructors]
connected_podcasts: [orchestrators-not-sages]
weight: 70
foundations: [ai-literacy, educational-development, teacher-role, teacher-ai-competency]
audience: [faculty developers, instructors]
level: [adult learning]
translation_of: faqs/faculty-ai-competencies
source_updated: "2026-11-28T19:00:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

O comitê de desenvolvimento docente tem uma vaga em janeiro e a pró-reitoria quer que ela seja sobre IA. Ou você dirige o centro de ensino, e três departamentos pediram "uma oficina de IA" que, na verdade, significa três coisas diferentes. Ou você usa essas ferramentas há um ano e quer saber o que ainda está faltando antes de reconstruir um curso em torno delas.

A conclusão: técnica de prompt é a menor parte disso. O corpo docente precisa julgar o que um modelo pode e o que não pode fazer, projetar tarefas e avaliações em torno desse julgamento e saber quando manter a ferramenta fora de um curso por completo. Confiança é um proxy ruim para qualquer uma dessas coisas, então construa o programa em torno de desempenho e das disciplinas, e não em torno de uma demonstração de ferramenta.

## A versão curta

**1.** Defina a competência em quatro dimensões, e acrescente uma camada de ensino para quem avalia estudantes.

**2.** Avalie por desempenho, não por questionário. Letramento autorrelatado e capacidade demonstrada divergem.

**3.** Coloque as disciplinas na sala. Expertise de conteúdo não se transfere para a integração de tecnologia.

**4.** Ensine explicitamente os domínios tecnológicos, porque são os que medem baixo mesmo entre docentes confiantes.

**5.** Trate "quando não usar isto" como competência, e dê ao corpo docente cobertura para recusar.

## Defina a competência antes de reservar a sala

A síntese sobre [[ai-literacy|letramento em IA]] desta base de conhecimento identifica quatro dimensões, e elas são uma agenda útil porque cada uma exige um tipo diferente de sessão:

- **Compreensão fundamental** das capacidades e limitações da IA.
- **Competência prática** no uso de ferramentas de IA.
- **[[critical-thinking|Avaliação crítica]]** de precisão, viés, adequação e incerteza.
- **Consciência [[ethics|ética]] e institucional** envolvendo questões como integridade, privacidade, [[equity-in-ai-education|equidade]] e [[governance|governança]].

Para instrutores, essas dimensões precisam de uma camada pedagógica em cima. O corpo docente deve ser capaz de decidir que trabalho cognitivo os estudantes precisam reter, selecionar usos de IA que sirvam aos objetivos de aprendizagem, projetar avaliações válidas na era da IA, ensinar os estudantes a verificar e regular o próprio uso, reconhecer [[hallucination-risk|alucinação]], dependência excessiva e [[ai-sycophancy|bajulação]], e saber quando o [[human-in-the-loop-ai|julgamento humano]] deve sobrepor a automação.

Eles também precisam de compreensão sistêmica suficiente para avaliar como fluxos de trabalho apoiados por [[generative-ai|IA generativa]] se encaixam. Uma oficina que ensina uma ferramenta isolada produz docentes que conseguem demonstrar a ferramenta e não conseguem dizer o que quebra quando ela é ligada a um fluxo de correção. [[teacher-ai-competency|Competência Docente em IA]] e [[educational-development|Desenvolvimento Docente]] trazem a versão longa desse argumento.

Escreva a lista antes de planejar as sessões. Quatro dimensões mais uma camada de ensino bastam para justificar quatro sessões em vez de uma, e bastam para dizer a um chefe de departamento sobre qual das quatro o pedido dele realmente é.

## Avalie desempenho, não confiança

O letramento em IA [[self-report-measures|autorrelatado]] pode divergir substancialmente da capacidade demonstrada, e esse é o alerta mais prático desta literatura para quem conduz desenvolvimento docente. Um questionário de confiança no final de uma oficina mede como a oficina pareceu.

Uma pesquisa pode até ser prevista bem demais. [[moreira-choez-explainable-ml-faculty-digital-competence-2026|Moreira-Choez et al. (2026)]] classificaram 314 de 315 docentes em faixas de competência a partir de uma escala de 300 itens com α = 0,997 e sem análise fatorial, e a vinculação institucional foi o maior contribuinte — um sinal de que as pontuações rastreavam onde as pessoas trabalham, não o que elas conseguem fazer.

A pesquisa sobre fluxos de trabalho [[agentic-ai|multiagente]] com professores acrescenta uma segunda razão para testar em vez de perguntar: pensamento sistêmico, crenças pedagógicas e [[self-efficacy|autoeficácia]] interagem na integração de IA, então a mesma sessão atinge de modo diferente dois docentes com a mesma formação de conteúdo. Isso argumenta a favor de programação diferenciada e contra a oficina de ferramenta única para todos que a maioria das instituições oferece.

A versão barata da avaliação de desempenho é uma tarefa, não um instrumento. Peça a cada participante que traga uma tarefa avaliativa, revise-a com o modelo durante a sessão e depois defenda a revisão para um colega: o que mudou, o que ela agora avalia, o que o estudante deixou de poder ser avaliado por. Isso leva vinte minutos e diz mais do que qualquer escala de avaliação de fim de dia. Uma variante comparativa testa a mesma coisa com um contraste mais nítido: peça aos participantes que planejem uma aula, faça o modelo redigir a mesma aula e depois peça que expliquem o que mantiveram, mudaram ou rejeitaram. [[yip-preservice-lesson-planning-genai-judgement-2026|Yip e colegas (2027)]] aplicaram essa sequência a 18 professores em formação inicial e encontraram três padrões estáveis — tradicionalistas centrados no professor, colaboradores seletivos e estrategistas emergentes — que acompanhavam a experiência prévia e as crenças sobre de quem é a responsabilidade de uma aula, e não a fluência em prompts. Dois limites importam se você adotar isso: a tarefa produz evidência de raciocínio avaliativo, mas nenhum padrão compartilhado para julgá-lo, e é um protocolo de entrevista de pesquisa, não um instrumento validado.

## Espere que o ponto fraco seja a integração

Pesquisa recente no ensino superior põe números em onde a competência docente é forte e onde ela quebra. [[sutedjo-faculty-genai-tpack-21-2026|Um levantamento com 127 docentes em uma grande universidade de pesquisa dos EUA]] usando o instrumento [[tpack|TPACK]]-21 encontrou conhecimento [[pedagogy|pedagógico]] do conteúdo autopercebido alto (M = 4,70) e conhecimento de [[tpack|conteúdo]] próximo do teto (M = 5,15). Os domínios integrados à tecnologia estavam marcadamente mais baixos: conhecimento pedagógico-tecnológico (M = 2,62), conhecimento tecnológico do conteúdo (M = 2,75) e TPACK holístico (M = 2,55, o mais baixo dos sete).

Leia a lacuna corretamente. São pessoas que sabem a matéria e sabem ensiná-la, e que não sabem como fazer um modelo fazer parte de nenhuma das duas. Expertise de conteúdo não previu conhecimento de integração de IA generativa (correlações de CK entre r = 0,11 e 0,15, todas não significativas), então um programa não pode supor que o domínio da matéria se transfere. Ele precisa construir competência por meio de trabalho deliberado e [[discipline-specific-aied|específico da disciplina]].

Mais um achado molda o desenho. Os três domínios integrados à tecnologia se correlacionaram entre r = 0,81 e 0,91, o que sugere que podem funcionar como uma única capacidade de integração de IA generativa. Se isso se sustentar, ensine-a como um fundamento compartilhado em vez de três habilidades separadas com três sessões separadas.

## Projete sessões em torno de um curso real

O que o treinamento pode e o que não pode fazer aparece com clareza em um [[pishtari-teacher-ai-training-learning-design-2026|estudo intrassujeitos com 13 professores do ensino superior]]. Dar aos professores um [[conversational-ai|chatbot]] melhorou significativamente a qualidade do [[learning-design|desenho de aprendizagem]] deles, com a parcela que atingia duas ou mais tarefas de ordem superior de Bloom subindo de **41,7% para 91,7%** (p = 0,01). O esforço cognitivo percebido caiu acentuadamente, mediana de 6,33 para 3,33 (p = 0,004). O treinamento de [[prompt-engineering|engenharia de prompt]] pedagógico acrescentado por cima **não melhorou ainda mais a qualidade** e elevou ligeiramente o esforço.

Três coisas decorrem disso, e a terceira é a que os programas pulam.

Acesso muda o [[teacher-role|comportamento docente]] com facilidade. Entregue ao corpo docente um modelo capaz e uma tarefa real e o trabalho à frente deles melhora em uma sessão.

Capacidade mais profunda exige mais que uma oficina. A camada de prompting acrescentou esforço e nenhuma qualidade medida. Ensinar pessoas a escrever prompts melhores é uma habilidade, e nesta evidência não é a restrição a um desenho melhor.

Ganhos de qualidade não provam que a prática foi internalizada. Treze professores reprojetaram bem uma tarefa com a ferramenta aberta. Se conseguiriam fazer isso um semestre depois, sem a ferramenta, é outra pergunta, e o estudo não a responde. Construa um acompanhamento no programa em vez de supor que o ganho persistiu.

## Cubra as partes do papel além do ensino

A competência também é uma questão institucional, e a maioria dos frameworks responde só a uma parte dela. [[crompton-faculty-technology-integration-standards-2026|Pesquisa baseada em design com 114 participantes em 28 instituições dos EUA e 11 países]] produziu seis padrões de tecnologia docente que abrangem o papel acadêmico completo: Instrutor, Coordenador, Líder, Pesquisador, Aprendiz e Colaborador. A razão dos autores para construí-los é a parte útil. Frameworks existentes ([[tpack|conhecimento tecnológico, pedagógico]], [[samr-model|SAMR]]) e padrões para educadores (ISTE, UNESCO, DigCompEdu) tratam de professores da [[k-12|educação básica]] ou cobrem apenas a dimensão do ensino.

Para quem desenvolve docentes, isso reenquadra o pedido. Um departamento que pede uma oficina de IA para seus instrutores está perguntando sobre um de seis papéis. Os coordenadores do mesmo departamento tomam decisões de nível de programa, seus pesquisadores escrevem com essas ferramentas e seus líderes aprovam compras. Uma sessão não consegue servir a todos eles, e fingir o contrário é como um programa termina com alta frequência e nenhuma mudança na prática.

## Abra espaço para recusar

A adoção resiste a um enquadramento puramente técnico, e a resistência costuma ser um julgamento e não uma lacuna. [[dai-genai-frenemy-teaching-autonomy-2026|Um levantamento com 287 professores em 27 países]] encontrou um modelo refinado que explicava **79,8% da variância** na intenção comportamental. A [[agency|autonomia]] artificial percebida influenciava a intenção apenas indiretamente, via utilidade. **A aversão ao risco foi um preditor negativo significativo** (−0,163), e os professores se preocupavam muito mais com riscos de [[cognitive-offloading|dependência excessiva]] e de [[academic-integrity|integridade]] dos estudantes do que com o próprio uso.

[[ai-integrated-teaching-identity-tensions|Entrevistas com dois acadêmicos experientes]] descrevem como essa preocupação se sente por dentro: **tensões de identidade** recorrentes entre pedagogia e plataforma, educador e facilitador, cuidado e conformidade, navegadas por meio de seletividade fundamentada em valores [[pedagogy|pedagógicos]].

Então a competência inclui julgamento profissional sobre quando não usar IA, e um programa que não consegue dizer isso em voz alta vai soar como argumento de venda justamente para os docentes cujo julgamento você mais quer na sala. Dois acadêmicos experientes são uma base de evidência pequena para uma afirmação grande; trate o achado sobre identidade como descrição de uma tensão real e não como efeito medido, e deixe que ele molde o tom das sessões.

## O que quem desenvolve docentes erra

Uma oficina de prompt é um programa de competência em IA. Ela cobre uma de quatro dimensões, e no estudo com 13 professores a camada de prompting acrescentou esforço sem acrescentar qualidade medida.

Docentes confiantes são docentes competentes. O autorrelato diverge da capacidade demonstrada, e o levantamento com 127 docentes encontrou conhecimento de conteúdo no teto ao lado de TPACK holístico em 2,55. A confiança acompanha a expertise de conteúdo, que é justamente o que esses docentes já têm.

Especialistas de conteúdo vão descobrir a integração sozinhos. O conhecimento de conteúdo não previu o conhecimento de integração naquele levantamento. A correlação foi não significativa, e é esse achado que justifica programação específica por disciplina em vez de um convite geral.

Um framework vai cobrir todo mundo. O padrão de seis papéis existe porque TPACK, SAMR e os principais padrões para educadores cobrem professores da educação básica ou apenas a dimensão do ensino.

Resistência é uma lacuna de conhecimento a ser preenchida. A aversão ao risco previu a intenção de forma negativa, e o [[learner-identity|trabalho sobre identidade]] descreve docentes raciocinando a partir de valores pedagógicos. Parte do que parece relutância é uma posição defensável sobre a dependência excessiva dos estudantes.

## O que vai voltar contra você

**"Não temos tempo de equipe para desenvolvimento baseado em desempenho."** Então não construa um programa. Construa um exercício de nível de tarefa: traga uma tarefa avaliativa, revise-a com o modelo, defenda a revisão. Essa é a versão de vinte minutos, e ela produz evidência de capacidade que um questionário de satisfação não produz.

**"Nosso corpo docente já usa essas ferramentas, então o treinamento está atrasado."** Uso não é o construto. O levantamento com 127 docentes descreve pessoas com alto conhecimento de conteúdo e pedagógico e baixo conhecimento integrado à tecnologia, e o estudo com 13 professores mostra a qualidade do desenho se movendo com o acesso enquanto a camada de prompting não acrescentou nada. Nenhum dos dois resultados diz que os docentes à sua frente integraram alguma coisa.

**"Isto é um problema de treinamento de TI."** O modelo de intenção coloca a utilidade, e não a capacidade técnica, no caminho da adoção, e a aversão ao risco corre ao lado dela. O obstáculo é o julgamento sobre os estudantes e sobre a disciplina, e é por isso que as sessões pertencem ao centro de ensino.

**"Frameworks de competência são burocracia desnecessária."** Eles são um mapa para uma vaga em janeiro. As quatro dimensões dizem o que deixar de fora, e os seis papéis dizem para qual público um pedido realmente é.

## O que fazer nesta semana

**1.** Escreva as quatro dimensões e a camada de ensino em uma página, e marque quais delas a sua oferta atual cobre.

**2.** Substitua o formulário de satisfação de fim de sessão por uma tarefa: uma tarefa avaliativa revisada e defendida.

**3.** Peça a dois departamentos um curso real e uma tarefa avaliativa real para trabalhar, em vez de um convite geral.

**4.** Acrescente um segmento sobre quando manter a IA fora de uma tarefa, e diga com clareza que recusar um uso específico é um julgamento profissional legítimo.

**5.** Decida a qual dos seis papéis a sua próxima sessão serve, e nomeie o público no convite.

## Para onde ir a seguir

A contraparte voltada aos estudantes é [[incorporating-ai-literacy|como devo incorporar a alfabetização em IA no meu curso?]], e [[ai-literacy-evidence|quais são as evidências sobre intervenções de alfabetização em IA no ensino superior?]] cobre quão sólida é essa base de evidências sobre letramento. Para o resumo da pesquisa voltado a instrutores, veja [[top-10-findings-ai-education-instructors|quais são os 10 principais achados da pesquisa em IA]]; [[teacher-ai-competency|Competência Docente em IA]] e [[educational-development|Desenvolvimento Docente]] trazem o material de framework, e [[course-ai-policy|como escrevo uma política de IA para o curso]] é o documento que a maior parte desse trabalho de desenvolvimento acaba produzindo.
